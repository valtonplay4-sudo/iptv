// C+ Main Application Controller — Pure Modular JavaScript SPA for Android WebView & Web

import {
  storage,
  DEFAULT_SETTINGS,
  DEFAULT_FILTERS
} from './services/storage.js';
import { androidBridge, registerCPlusGlobalBridge } from './services/androidBridge.js';
import { channelProvider } from './services/channelProvider.js';
import { t } from './services/i18n.js';
import { getCPlusLogoSvg, icons } from './components/logo.js';
import { renderChannelCard, escapeHtml } from './components/channelCard.js';
import { renderHomePage } from './pages/home.js';
import { renderExplorePage } from './pages/explore.js';
import { renderFavoritesPage } from './pages/favorites.js';
import { renderHistoryPage } from './pages/history.js';
import { renderProfilePage } from './pages/profile.js';
import { renderSettingsPage, renderSettingSelectorSheet } from './pages/settings.js';
import { renderPlayerPage } from './pages/player.js';

const rootEl = document.getElementById('app');

// Seed realistic initial history if totally empty on first open? No — let's keep history organically updated when channels play,
// OR seed 0 items so empty state works cleanly, and automatically log every playback!
const state = {
  route: 'home', // 'home' | 'explore' | 'favorites' | 'history' | 'profile' | 'settings' | 'player'
  previousRoute: 'home',
  drawerOpen: false,
  searchOpen: false,
  searchQuery: '',
  heroIndex: 0,
  selectedHomeCategory: null,
  showAllCountries: false,
  favorites: storage.getFavorites(),
  history: storage.getHistory(),
  settings: storage.getSettings(),
  profile: storage.getProfile(),
  notifications: storage.getNotifications(),
  filters: storage.getFilters(),
  draftFilters: structuredClone(storage.getFilters()),
  openHistoryMenuId: null,
  profileSubView: null,
  settingsSubView: null,
  activeSettingSheet: null,
  playStoreModalOpen: false,
  playStoreRating: 5,
  toast: null,
  player: {
    channelId: null,
    isPlaying: true,
    volume: 80,
    muted: false,
    brightness: 100,
    locked: false,
    fullscreen: false,
    controlsVisible: true,
    activeTab: 'upnext', // 'upnext' | 'related'
    osd: null
  }
};

let heroTimer = null;
let controlsHideTimer = null;
let osdTimer = null;
let toastTimer = null;
let watchSessionTimer = null;
let activeHistoryEntryId = null;

// ======================== THEME & INITIALIZATION ========================

function applyTheme() {
  const isLight = state.settings.theme === 'Claro';
  document.documentElement.setAttribute('data-theme', isLight ? 'light' : 'dark');
  const metaTheme = document.querySelector('meta[name="theme-color"]');
  if (metaTheme) {
    metaTheme.setAttribute('content', isLight ? '#f4f5f7' : '#060608');
  }
}

function showToast(message) {
  state.toast = message;
  renderToastOnly();
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    state.toast = null;
    renderToastOnly();
  }, 2400);
}

function renderToastOnly() {
  const existing = document.getElementById('toast-host');
  if (!existing) return;
  existing.innerHTML = state.toast
    ? `<div class="toast-msg" role="status">${escapeHtml(state.toast)}</div>`
    : '';
}

function startHeroRotation() {
  clearInterval(heroTimer);
  heroTimer = setInterval(() => {
    if (state.route !== 'home' || state.selectedHomeCategory || state.searchOpen) return;
    const featured = channelProvider.getFeatured();
    if (featured.length <= 1) return;
    state.heroIndex = (state.heroIndex + 1) % featured.length;
    render();
  }, 5500);
}

// ======================== NAVIGATION & PLAYBACK ========================

function navigate(route, { keepSubViews = false } = {}) {
  if (state.route === 'player' && route !== 'player') {
    stopWatchTimer();
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    }
    state.player.fullscreen = false;
  }

  if (route !== state.route && state.route !== 'player') {
    state.previousRoute = state.route;
  }

  state.route = route;
  state.drawerOpen = false;
  state.openHistoryMenuId = null;
  if (!keepSubViews) {
    state.profileSubView = null;
    state.settingsSubView = null;
  }
  if (route === 'explore') {
    state.draftFilters = structuredClone(state.filters);
  }
  if (route !== 'home') {
    state.selectedHomeCategory = null;
  }
  androidBridge.onRouteChanged(route);
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
}

function openChannelInPlayer(channelId) {
  const channel = channelProvider.getById(channelId);
  if (!channel) return;

  state.searchOpen = false;
  state.searchQuery = '';
  state.drawerOpen = false;
  state.openHistoryMenuId = null;

  if (state.route !== 'player') {
    state.previousRoute = state.route;
  }
  state.route = 'player';
  state.player.channelId = channel.id;
  state.player.isPlaying = state.settings.autoplay !== false;
  state.player.locked = false;
  state.player.controlsVisible = true;
  state.player.activeTab = 'upnext';

  recordHistoryPlayback(channel.id);
  startWatchTimer();
  scheduleControlsAutoHide();
  androidBridge.playChannel(channel);
  androidBridge.onRouteChanged('player');
  window.scrollTo({ top: 0, behavior: 'instant' });
  render();
}

function recordHistoryPlayback(channelId) {
  const entryId = `${channelId}-${Date.now()}`;
  activeHistoryEntryId = entryId;
  const filtered = state.history.filter((item) => item.channelId !== channelId);
  const nextHistory = [
    {
      id: entryId,
      channelId,
      watchedAt: new Date().toISOString(),
      durationSec: 0
    },
    ...filtered
  ].slice(0, 50);

  state.history = nextHistory;
  storage.saveHistory(state.history);
}

function startWatchTimer() {
  stopWatchTimer();
  watchSessionTimer = setInterval(() => {
    if (state.route !== 'player' || !state.player.isPlaying || !activeHistoryEntryId) return;
    const item = state.history.find((h) => h.id === activeHistoryEntryId);
    if (item) {
      item.durationSec = (item.durationSec || 0) + 1;
      storage.saveHistory(state.history);
    }
  }, 1000);
}

function stopWatchTimer() {
  clearInterval(watchSessionTimer);
  watchSessionTimer = null;
}

function scheduleControlsAutoHide() {
  clearTimeout(controlsHideTimer);
  if (state.route !== 'player' || !state.player.isPlaying || state.player.locked) return;
  controlsHideTimer = setTimeout(() => {
    if (state.route === 'player' && state.player.isPlaying && !state.player.locked) {
      state.player.controlsVisible = false;
      const overlay = document.querySelector('.player-controls');
      if (overlay) overlay.classList.add('is-hidden');
    }
  }, 3500);
}

function showPlayerOsd(type) {
  state.player.osd = { type };
  clearTimeout(osdTimer);
  renderPlayerOsdOnly();
  osdTimer = setTimeout(() => {
    state.player.osd = null;
    renderPlayerOsdOnly();
  }, 1000);
}

function renderPlayerOsdOnly() {
  const stage = document.getElementById('player-stage');
  if (!stage) return;
  const old = stage.querySelector('.player-osd');
  if (old) old.remove();
  if (!state.player.osd) return;

  const effectiveVol = state.player.muted ? 0 : state.player.volume;
  const div = document.createElement('div');
  div.className = 'player-osd';
  div.setAttribute('role', 'status');
  if (state.player.osd.type === 'brightness') {
    div.innerHTML = `${icons.sun}<div class="player-osd__bar"><div class="player-osd__fill" style="width:${state.player.brightness}%"></div></div><span class="tabular-nums">${Math.round(state.player.brightness)}%</span>`;
  } else if (state.player.osd.type === 'volume') {
    div.innerHTML = `${effectiveVol === 0 ? icons.volumeMute : icons.volume}<div class="player-osd__bar"><div class="player-osd__fill" style="width:${effectiveVol}%"></div></div><span class="tabular-nums">${Math.round(effectiveVol)}%</span>`;
  } else {
    div.innerHTML = `${state.player.isPlaying ? icons.play : icons.pause}<span>${state.player.isPlaying ? 'A reproduzir' : 'Em pausa'}</span>`;
  }
  stage.appendChild(div);
}

// ======================== FAVORITES ========================

function toggleFavorite(channelId) {
  const exists = state.favorites.includes(channelId);
  if (exists) {
    state.favorites = state.favorites.filter((id) => id !== channelId);
    showToast('Removido dos favoritos');
  } else {
    state.favorites = [channelId, ...state.favorites];
    showToast('Adicionado aos favoritos');
  }
  storage.saveFavorites(state.favorites);
  render();
}

// ======================== SHELL RENDERING ========================

function renderTopBar() {
  if (state.route === 'player') return '';

  const lang = state.settings.language;
  const isHome = state.route === 'home' && !state.selectedHomeCategory;
  const variant = state.settings.theme === 'Claro' ? 'light' : 'dark';
  const initials = (state.profile.name || 'C').slice(0, 1).toUpperCase();

  const routeTitles = {
    explore: t(lang, 'navExplore'),
    favorites: t(lang, 'navFavorites'),
    history: t(lang, 'navHistory'),
    profile: t(lang, 'navProfile'),
    settings: t(lang, 'navSettings')
  };

  if (state.searchOpen) {
    return `
      <header class="top-bar">
        <div class="search-bar-expand" style="max-width:none;margin-left:0;">
          <div class="search-input-wrap">
            ${icons.search}
            <input
              id="global-search-input"
              type="search"
              placeholder="${escapeHtml(t(lang, 'searchPlaceholder'))}"
              value="${escapeHtml(state.searchQuery)}"
              autocomplete="off"
              aria-label="Pesquisar canais"
            />
            <button type="button" class="icon-btn" style="min-width:34px;min-height:34px;" data-action="close-search" aria-label="Fechar pesquisa">
              ${icons.close}
            </button>
          </div>
        </div>
      </header>
    `;
  }

  return `
    <header class="top-bar ${isHome ? 'top-bar--overlay' : ''}">
      <div class="top-bar__left">
        ${
          state.route === 'home'
            ? `
              <button type="button" class="icon-btn top-bar__menu-btn" data-action="open-drawer" aria-label="Abrir menu">
                ${icons.menu}
              </button>
              <a href="#home" data-action="navigate" data-route="home" style="display:inline-flex;align-items:center;" aria-label="C+ Início">
                ${getCPlusLogoSvg({ variant, height: 26 })}
              </a>`
            : `
              <button type="button" class="icon-btn" data-action="header-back" aria-label="Voltar">
                ${icons.back}
              </button>
              <div class="top-bar__title-group">
                <span class="top-bar__page-title">${escapeHtml(routeTitles[state.route] || 'C+')}</span>
              </div>`
        }
      </div>

      <div class="top-bar__right">
        <button type="button" class="icon-btn" data-action="open-search" aria-label="Pesquisar">
          ${icons.search}
        </button>
        ${
          state.route === 'home'
            ? `<button type="button" class="icon-btn" data-action="navigate" data-route="profile" aria-label="${t(lang, 'navProfile')}">
                <span class="profile-avatar-btn">${escapeHtml(initials)}</span>
              </button>`
            : ''
        }
      </div>
    </header>
  `;
}

function renderDesktopRail() {
  const lang = state.settings.language;
  const variant = state.settings.theme === 'Claro' ? 'light' : 'dark';
  const links = [
    { route: 'home', label: t(lang, 'navHome'), icon: icons.home },
    { route: 'explore', label: t(lang, 'navExplore'), icon: icons.explore },
    { route: 'favorites', label: t(lang, 'navFavorites'), icon: icons.heartOutline },
    { route: 'history', label: t(lang, 'navHistory'), icon: icons.history },
    { route: 'profile', label: t(lang, 'navProfile'), icon: icons.profile }
  ];

  return `
    <aside class="desktop-rail" aria-label="Navegação principal">
      <div class="desktop-rail__brand">
        <a href="#home" data-action="navigate" data-route="home" aria-label="C+ Início">
          ${getCPlusLogoSvg({ variant, height: 28 })}
        </a>
      </div>
      <nav class="desktop-rail__nav">
        ${links
          .map(
            (item) => `
            <button
              type="button"
              class="desktop-rail__link ${state.route === item.route ? 'is-active' : ''}"
              data-action="navigate"
              data-route="${item.route}"
            >
              ${item.icon}
              <span>${escapeHtml(item.label)}</span>
            </button>`
          )
          .join('')}
      </nav>
      <div class="desktop-rail__footer">
        <button
          type="button"
          class="desktop-rail__link ${state.route === 'settings' ? 'is-active' : ''}"
          data-action="navigate"
          data-route="settings"
        >
          ${icons.settings}
          <span>${escapeHtml(t(lang, 'navSettings'))}</span>
        </button>
      </div>
    </aside>
  `;
}

function renderBottomNav() {
  if (state.route === 'player') return '';
  const lang = state.settings.language;
  const tabs = [
    { route: 'home', label: t(lang, 'navHome'), icon: icons.home },
    { route: 'explore', label: t(lang, 'navExplore'), icon: icons.explore },
    {
      route: 'favorites',
      label: t(lang, 'navFavorites'),
      icon: state.route === 'favorites' ? icons.heartFilled : icons.heartOutline
    },
    { route: 'profile', label: t(lang, 'navProfile'), icon: icons.profile }
  ];

  return `
    <nav class="bottom-nav" aria-label="Navegação inferior">
      ${tabs
        .map(
          (tab) => `
          <button
            type="button"
            class="bottom-nav__item ${state.route === tab.route ? 'is-active' : ''}"
            data-action="navigate"
            data-route="${tab.route}"
            aria-current="${state.route === tab.route ? 'page' : 'false'}"
          >
            ${tab.icon}
            <span>${escapeHtml(tab.label)}</span>
          </button>`
        )
        .join('')}
    </nav>
  `;
}

function renderDrawer() {
  const lang = state.settings.language;
  const variant = state.settings.theme === 'Claro' ? 'light' : 'dark';
  const openClass = state.drawerOpen ? 'is-open' : '';

  return `
    <div class="drawer-backdrop ${openClass}" data-action="close-drawer"></div>
    <aside class="drawer-panel ${openClass}" aria-label="Menu lateral">
      <div class="drawer-header">
        ${getCPlusLogoSvg({ variant, height: 26 })}
        <button type="button" class="icon-btn" data-action="close-drawer" aria-label="Fechar menu">
          ${icons.close}
        </button>
      </div>
      <nav class="drawer-nav">
        <button type="button" class="drawer-item ${state.route === 'home' ? 'is-active' : ''}" data-action="navigate" data-route="home">
          ${icons.home}<span>${t(lang, 'navHome')}</span>
        </button>
        <button type="button" class="drawer-item ${state.route === 'explore' ? 'is-active' : ''}" data-action="navigate" data-route="explore">
          ${icons.explore}<span>${t(lang, 'navExplore')}</span>
        </button>
        <button type="button" class="drawer-item ${state.route === 'favorites' ? 'is-active' : ''}" data-action="navigate" data-route="favorites">
          ${icons.heartOutline}<span>${t(lang, 'navFavorites')}</span>
        </button>
        <button type="button" class="drawer-item ${state.route === 'history' ? 'is-active' : ''}" data-action="navigate" data-route="history">
          ${icons.history}<span>${t(lang, 'navHistory')}</span>
        </button>
        <div class="drawer-divider"></div>
        <button type="button" class="drawer-item ${state.route === 'profile' ? 'is-active' : ''}" data-action="navigate" data-route="profile">
          ${icons.profile}<span>${t(lang, 'navProfile')}</span>
        </button>
        <button type="button" class="drawer-item ${state.route === 'settings' ? 'is-active' : ''}" data-action="navigate" data-route="settings">
          ${icons.settings}<span>${t(lang, 'navSettings')}</span>
        </button>
      </nav>
    </aside>
  `;
}

function renderSearchOverlay() {
  if (!state.searchOpen) return '';
  return `<div id="search-overlay-host" class="search-overlay">${renderSearchOverlayInner()}</div>`;
}

function renderSearchOverlayInner() {
  const results = channelProvider.filterChannels({ query: state.searchQuery });
  const lang = state.settings.language;

  if (results.length === 0) {
    return `
      <div class="empty-state" style="min-height:46vh;">
        <p class="empty-state__title">Sem resultados para "${escapeHtml(state.searchQuery)}"</p>
        <p class="empty-state__desc">Pesquise pelo nome do canal, país ou categoria.</p>
      </div>
    `;
  }

  return `
    <div class="page-container">
      <p style="font-size:0.86rem;color:var(--text-secondary);margin-bottom:8px;">
        ${results.length} ${results.length === 1 ? 'canal encontrado' : 'canais encontrados'}
      </p>
      <div class="channels-grid" style="padding-left:0;padding-right:0;">
        ${results
          .map((ch, idx) =>
            renderChannelCard(ch, {
              isFavorite: state.favorites.includes(ch.id),
              grid: true,
              index: idx,
              language: lang
            })
          )
          .join('')}
      </div>
    </div>
  `;
}

function renderPlayStoreModal() {
  if (!state.playStoreModalOpen) return '';
  return `
    <div class="sheet-backdrop" data-action="close-sheet">
      <div class="sheet-panel" onclick="event.stopPropagation()">
        <div class="sheet-handle"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <h2 style="font-family:var(--font-display);font-size:1.08rem;font-weight:700;">Avaliar C+ na Play Store</h2>
          <button type="button" class="icon-btn" data-action="close-sheet" aria-label="Fechar">${icons.close}</button>
        </div>
        <p style="font-size:0.88rem;color:var(--text-secondary);">
          A sua opinião ajuda a melhorar a experiência de streaming no Android.
        </p>
        <div style="display:flex;justify-content:center;gap:8px;padding:8px 0;">
          ${[1, 2, 3, 4, 5]
            .map(
              (n) => `
              <button
                type="button"
                class="icon-btn"
                style="color:${n <= state.playStoreRating ? 'var(--brand-gold)' : 'var(--text-muted)'};transform:scale(1.15);"
                data-action="set-playstore-rating"
                data-rating="${n}"
                aria-label="${n} estrelas"
              >
                ${icons.star}
              </button>`
            )
            .join('')}
        </div>
        <button type="button" class="btn btn--primary btn--full" data-action="submit-playstore-rating">
          Enviar avaliação (${state.playStoreRating}/5)
        </button>
      </div>
    </div>
  `;
}

function renderCurrentRoute() {
  switch (state.route) {
    case 'explore':
      return renderExplorePage(state);
    case 'favorites':
      return renderFavoritesPage(state);
    case 'history':
      return renderHistoryPage(state);
    case 'profile':
      return renderProfilePage(state);
    case 'settings':
      return renderSettingsPage(state);
    case 'player':
      return renderPlayerPage(state);
    case 'home':
    default:
      return renderHomePage(state);
  }
}

function render() {
  applyTheme();
  const shellClass = state.route === 'player' ? 'app-shell' : 'app-shell app-shell--with-rail';
  rootEl.className = shellClass;

  rootEl.innerHTML = `
    ${state.route !== 'player' ? renderDesktopRail() : ''}
    ${renderTopBar()}
    <main class="app-main ${state.route === 'player' ? 'app-main--player' : ''}">
      ${renderCurrentRoute()}
    </main>
    ${renderBottomNav()}
    ${renderDrawer()}
    ${renderSearchOverlay()}
    ${state.activeSettingSheet ? renderSettingSelectorSheet(state.activeSettingSheet, state.settings[state.activeSettingSheet]) : ''}
    ${renderPlayStoreModal()}
    <div id="toast-host" class="toast-container">
      ${state.toast ? `<div class="toast-msg" role="status">${escapeHtml(state.toast)}</div>` : ''}
    </div>
  `;

  attachDynamicListeners();
}

// ======================== EVENT DELEGATION & GESTURES ========================

function attachDynamicListeners() {
  const searchInput = document.getElementById('global-search-input');
  if (searchInput) {
    searchInput.focus();
    const len = searchInput.value.length;
    searchInput.setSelectionRange(len, len);
    searchInput.addEventListener('input', (e) => {
      state.searchQuery = e.target.value;
      const overlayHost = document.getElementById('search-overlay-host');
      if (overlayHost) {
        overlayHost.innerHTML = renderSearchOverlayInner();
      }
    });
  }

  const profileForm = document.getElementById('profile-edit-form');
  if (profileForm) {
    profileForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const formData = new FormData(profileForm);
      state.profile = {
        ...state.profile,
        name: String(formData.get('name') || 'Valton Play').trim() || 'Valton Play',
        email: String(formData.get('email') || '').trim(),
        signedIn: true
      };
      storage.saveProfile(state.profile);
      state.profileSubView = null;
      showToast('Perfil atualizado');
      render();
    });
  }

  const volSlider = document.querySelector('[data-action="player-volume-input"]');
  if (volSlider) {
    volSlider.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      state.player.volume = val;
      state.player.muted = val === 0;
      androidBridge.setVolume(val);
      showPlayerOsd('volume');
      scheduleControlsAutoHide();
    });
  }

  const playerStage = document.getElementById('player-stage');
  if (playerStage) {
    attachPlayerStageGestures(playerStage);
  }
}

function attachPlayerStageGestures(stage) {
  let pointerStartY = 0;
  let pointerStartX = 0;
  let pointerActive = false;
  let gestureMode = null; // 'brightness' | 'volume' | null
  let initialBrightness = state.player.brightness;
  let initialVolume = state.player.volume;
  let lastTapTime = 0;
  let singleTapTimeout = null;

  stage.addEventListener('pointerdown', (e) => {
    // Ignore drags starting directly on interactive controls
    if (e.target.closest('button, input')) return;
    pointerActive = true;
    pointerStartX = e.clientX;
    pointerStartY = e.clientY;
    gestureMode = null;
    initialBrightness = state.player.brightness;
    initialVolume = state.player.muted ? 0 : state.player.volume;
  });

  stage.addEventListener('pointermove', (e) => {
    if (!pointerActive || state.player.locked) return;
    const dy = pointerStartY - e.clientY;
    const dx = Math.abs(e.clientX - pointerStartX);

    if (!gestureMode && Math.abs(dy) > 14 && Math.abs(dy) > dx) {
      const rect = stage.getBoundingClientRect();
      const isLeftSide = pointerStartX - rect.left < rect.width / 2;
      gestureMode = isLeftSide ? 'brightness' : 'volume';
    }

    if (gestureMode === 'brightness') {
      const rect = stage.getBoundingClientRect();
      const deltaPercent = (dy / Math.max(rect.height, 160)) * 100;
      const next = Math.min(100, Math.max(15, initialBrightness + deltaPercent));
      state.player.brightness = next;
      const surface = stage.querySelector('.player-video-surface');
      if (surface) {
        const brightnessCss = (0.35 + (next / 100) * 0.65).toFixed(2);
        surface.style.filter = `brightness(${brightnessCss})`;
      }
      androidBridge.setBrightness(next);
      showPlayerOsd('brightness');
    } else if (gestureMode === 'volume') {
      const rect = stage.getBoundingClientRect();
      const deltaPercent = (dy / Math.max(rect.height, 160)) * 100;
      const next = Math.min(100, Math.max(0, initialVolume + deltaPercent));
      state.player.volume = next;
      state.player.muted = next === 0;
      const slider = stage.querySelector('.player-volume-slider');
      if (slider) slider.value = String(Math.round(next));
      androidBridge.setVolume(next);
      showPlayerOsd('volume');
    }
  });

  stage.addEventListener('pointerup', (e) => {
    if (!pointerActive) return;
    pointerActive = false;

    if (gestureMode) {
      gestureMode = null;
      return;
    }

    if (e.target.closest('button, input')) return;

    const now = Date.now();
    if (now - lastTapTime < 280 && !state.player.locked) {
      clearTimeout(singleTapTimeout);
      lastTapTime = 0;
      state.player.isPlaying = !state.player.isPlaying;
      androidBridge.togglePlayPause(state.player.isPlaying);
      showPlayerOsd('playpause');
      render();
      scheduleControlsAutoHide();
    } else {
      lastTapTime = now;
      singleTapTimeout = setTimeout(() => {
        if (state.player.locked) {
          showToast('Controlos bloqueados. Toque em Desbloquear.');
          return;
        }
        state.player.controlsVisible = !state.player.controlsVisible;
        const overlay = stage.querySelector('.player-controls');
        if (overlay) {
          overlay.classList.toggle('is-hidden', !state.player.controlsVisible);
        }
        if (state.player.controlsVisible) {
          scheduleControlsAutoHide();
        }
      }, 240);
    }
  });

  stage.addEventListener('pointercancel', () => {
    pointerActive = false;
    gestureMode = null;
  });
}

// Global Click Delegation
rootEl.addEventListener('click', (e) => {
  const actionEl = e.target.closest('[data-action]');
  if (!actionEl) {
    if (state.openHistoryMenuId) {
      state.openHistoryMenuId = null;
      render();
    }
    return;
  }

  const action = actionEl.dataset.action;

  switch (action) {
    case 'navigate':
      e.preventDefault();
      navigate(actionEl.dataset.route);
      break;

    case 'header-back':
      if (state.profileSubView) {
        state.profileSubView = null;
        render();
      } else if (state.settingsSubView) {
        state.settingsSubView = null;
        render();
      } else {
        navigate('home');
      }
      break;

    case 'open-drawer':
      state.drawerOpen = true;
      render();
      break;

    case 'close-drawer':
      state.drawerOpen = false;
      render();
      break;

    case 'open-search':
      state.searchOpen = true;
      render();
      break;

    case 'close-search':
      state.searchOpen = false;
      state.searchQuery = '';
      render();
      break;

    case 'toggle-favorite':
      e.stopPropagation();
      toggleFavorite(actionEl.dataset.channelId);
      break;

    case 'open-player':
      openChannelInPlayer(actionEl.dataset.channelId);
      break;

    case 'switch-player-channel':
      openChannelInPlayer(actionEl.dataset.channelId);
      break;

    case 'exit-player':
      navigate(state.previousRoute === 'player' ? 'home' : state.previousRoute || 'home');
      break;

    case 'set-hero-index':
      state.heroIndex = Number(actionEl.dataset.index || 0);
      startHeroRotation();
      render();
      break;

    case 'open-category-view':
      state.selectedHomeCategory = actionEl.dataset.categoryId;
      window.scrollTo({ top: 0, behavior: 'instant' });
      render();
      break;

    case 'close-category-view':
      state.selectedHomeCategory = null;
      render();
      break;

    case 'scroll-carousel': {
      const target = document.getElementById(actionEl.dataset.target);
      if (target) {
        const dir = actionEl.dataset.direction === 'prev' ? -1 : 1;
        target.scrollBy({ left: dir * Math.max(target.clientWidth * 0.72, 280), behavior: 'smooth' });
      }
      break;
    }

    case 'toggle-show-all-countries':
      state.showAllCountries = !state.showAllCountries;
      render();
      break;

    case 'toggle-draft-country': {
      const cid = actionEl.dataset.countryId;
      const list = state.draftFilters.countries;
      state.draftFilters.countries = list.includes(cid)
        ? list.filter((x) => x !== cid)
        : [...list, cid];
      render();
      break;
    }

    case 'select-all-countries':
      state.draftFilters.countries = [];
      showToast('Todos os países selecionados');
      render();
      break;

    case 'toggle-draft-category': {
      const cat = actionEl.dataset.categoryId;
      const list = state.draftFilters.categories;
      state.draftFilters.categories = list.includes(cat)
        ? list.filter((x) => x !== cat)
        : [...list, cat];
      render();
      break;
    }

    case 'select-all-categories':
      state.draftFilters.categories = [];
      showToast('Todas as categorias selecionadas');
      render();
      break;

    case 'clear-draft-filters':
      state.draftFilters = structuredClone(DEFAULT_FILTERS);
      render();
      break;

    case 'apply-explore-filters':
      state.filters = structuredClone(state.draftFilters);
      storage.saveFilters(state.filters);
      state.heroIndex = 0;
      showToast('Filtros aplicados');
      navigate('home');
      break;

    case 'clear-active-filters':
      state.filters = structuredClone(DEFAULT_FILTERS);
      state.draftFilters = structuredClone(DEFAULT_FILTERS);
      storage.saveFilters(state.filters);
      state.heroIndex = 0;
      showToast('Filtros limpos');
      render();
      break;

    case 'toggle-history-menu': {
      e.stopPropagation();
      const id = actionEl.dataset.entryId;
      state.openHistoryMenuId = state.openHistoryMenuId === id ? null : id;
      render();
      break;
    }

    case 'remove-history-item':
      e.stopPropagation();
      state.history = state.history.filter((item) => item.id !== actionEl.dataset.entryId);
      state.openHistoryMenuId = null;
      storage.saveHistory(state.history);
      showToast('Registo removido do histórico');
      render();
      break;

    case 'clear-history':
      state.history = [];
      state.openHistoryMenuId = null;
      storage.saveHistory([]);
      showToast('Histórico limpo');
      render();
      break;

    case 'open-profile-subview':
      state.profileSubView = actionEl.dataset.subview;
      render();
      break;

    case 'close-profile-subview':
      state.profileSubView = null;
      state.settingsSubView = null;
      render();
      break;

    case 'toggle-premium-plan':
      state.profile.isPremium = !state.profile.isPremium;
      state.profile.accountStatus = state.profile.isPremium ? 'Premium' : 'Padrão';
      storage.saveProfile(state.profile);
      showToast(state.profile.isPremium ? 'C+ Premium ativado!' : 'Plano alterado para Padrão');
      render();
      break;

    case 'mark-all-notifications-read':
      state.notifications = state.notifications.map((n) => ({ ...n, read: true }));
      storage.saveNotifications(state.notifications);
      render();
      break;

    case 'profile-sign-out':
      state.profile.signedIn = !state.profile.signedIn;
      storage.saveProfile(state.profile);
      showToast(state.profile.signedIn ? 'Sessão iniciada' : 'Sessão encerrada');
      render();
      break;

    case 'toggle-setting': {
      const key = actionEl.dataset.setting;
      state.settings[key] = !state.settings[key];
      storage.saveSettings(state.settings);
      render();
      break;
    }

    case 'open-setting-sheet':
      state.activeSettingSheet = actionEl.dataset.setting;
      render();
      break;

    case 'select-setting-option': {
      const key = actionEl.dataset.setting;
      const val = actionEl.dataset.value;
      state.settings[key] = val;
      state.activeSettingSheet = null;
      storage.saveSettings(state.settings);
      showToast('Definição atualizada');
      render();
      break;
    }

    case 'open-settings-about':
      state.settingsSubView = 'about';
      render();
      break;

    case 'rate-play-store':
      if (!androidBridge.rateOnPlayStore()) {
        state.playStoreModalOpen = true;
        render();
      }
      break;

    case 'set-playstore-rating':
      state.playStoreRating = Number(actionEl.dataset.rating || 5);
      render();
      break;

    case 'submit-playstore-rating':
      state.playStoreModalOpen = false;
      showToast(`Obrigado pela sua avaliação de ${state.playStoreRating} estrelas!`);
      render();
      break;

    case 'share-app': {
      const payload = {
        title: 'C+',
        text: 'Assiste aos teus canais favoritos no C+!',
        url: window.location.href
      };
      if (!androidBridge.shareApp(payload)) {
        if (navigator.share) {
          navigator.share(payload).catch(() => {});
        } else if (navigator.clipboard) {
          navigator.clipboard.writeText(payload.url).catch(() => {});
          showToast('Ligação da aplicação copiada');
        } else {
          showToast('Pronto para partilhar C+');
        }
      }
      break;
    }

    case 'reset-settings':
      state.settings = structuredClone(DEFAULT_SETTINGS);
      storage.saveSettings(state.settings);
      showToast('Definições redefinidas');
      render();
      break;

    case 'close-sheet':
      state.activeSettingSheet = null;
      state.playStoreModalOpen = false;
      render();
      break;

    case 'player-toggle-play':
      state.player.isPlaying = !state.player.isPlaying;
      androidBridge.togglePlayPause(state.player.isPlaying);
      scheduleControlsAutoHide();
      render();
      break;

    case 'player-toggle-mute':
      state.player.muted = !state.player.muted;
      androidBridge.setVolume(state.player.muted ? 0 : state.player.volume);
      showPlayerOsd('volume');
      scheduleControlsAutoHide();
      render();
      break;

    case 'player-toggle-lock':
      state.player.locked = !state.player.locked;
      if (!state.player.locked) {
        state.player.controlsVisible = true;
        scheduleControlsAutoHide();
      }
      render();
      break;

    case 'player-toggle-fullscreen': {
      state.player.fullscreen = !state.player.fullscreen;
      androidBridge.setFullscreen(state.player.fullscreen);
      const stage = document.getElementById('player-stage');
      if (state.player.fullscreen && stage && stage.requestFullscreen) {
        stage.requestFullscreen().catch(() => {});
      } else if (!state.player.fullscreen && document.fullscreenElement) {
        document.exitFullscreen().catch(() => {});
      }
      scheduleControlsAutoHide();
      render();
      break;
    }

    case 'player-set-tab':
      state.player.activeTab = actionEl.dataset.tab;
      render();
      break;
  }
});

// Keyboard accessibility for channel cards (Enter/Space)
rootEl.addEventListener('keydown', (e) => {
  if (e.key === 'Enter' || e.key === ' ') {
    const card = e.target.closest('.channel-card[data-action="open-player"]');
    if (card && !e.target.closest('button')) {
      e.preventDefault();
      openChannelInPlayer(card.dataset.channelId);
    }
  }
});

// Register Global Bridge for Android Studio WebView Native Calls
registerCPlusGlobalBridge({
  onExternalChannels(list) {
    channelProvider.setExternalChannels(list, 'native');
    render();
  },
  onNativePlaybackState(isPlaying) {
    state.player.isPlaying = isPlaying;
    if (state.route === 'player') render();
  },
  onExternalEpg(channelId, epgData) {
    const ch = channelProvider.getById(channelId);
    if (ch) {
      ch.epg = epgData;
      if (state.route === 'player' && state.player.channelId === channelId) {
        render();
      }
    }
  },
  onHardwareBack() {
    if (state.drawerOpen) {
      state.drawerOpen = false;
      render();
      return true;
    }
    if (state.searchOpen) {
      state.searchOpen = false;
      state.searchQuery = '';
      render();
      return true;
    }
    if (state.activeSettingSheet || state.playStoreModalOpen) {
      state.activeSettingSheet = null;
      state.playStoreModalOpen = false;
      render();
      return true;
    }
    if (state.route === 'player') {
      navigate(state.previousRoute === 'player' ? 'home' : state.previousRoute || 'home');
      return true;
    }
    if (state.profileSubView || state.settingsSubView) {
      state.profileSubView = null;
      state.settingsSubView = null;
      render();
      return true;
    }
    if (state.selectedHomeCategory) {
      state.selectedHomeCategory = null;
      render();
      return true;
    }
    if (state.route !== 'home') {
      navigate('home');
      return true;
    }
    return false;
  }
});

// Boot App
render();
startHeroRotation();
