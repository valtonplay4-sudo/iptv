// Player Visual Interface — Prepared for Native Android Playback Integration
// Includes: Gestures (Left Brightness, Right Volume, Single Tap Controls, Double Tap Play/Pause),
// Lock Controls, Auto-hide HUD, Fullscreen, A seguir (EPG), Outros canais.
// Strictly NO report or share channel options.

import { channelProvider } from '../services/channelProvider.js';
import { icons } from '../components/logo.js';
import {
  renderChannelLogoMarkup,
  getLogoStageClass,
  escapeHtml
} from '../components/channelCard.js';
import { t } from '../services/i18n.js';

export function renderPlayerPage(state) {
  const { player, favorites, settings } = state;
  const lang = settings.language;
  const channel = channelProvider.getById(player.channelId);

  if (!channel) {
    return `
      <div class="empty-state">
        <p class="empty-state__title">Canal indisponível</p>
        <button type="button" class="btn btn--primary" data-action="navigate" data-route="home">Voltar ao Início</button>
      </div>
    `;
  }

  const isFav = favorites.includes(channel.id);
  const related = channelProvider.getRelated(channel, 12);
  const brightnessCss = (0.35 + (player.brightness / 100) * 0.65).toFixed(2);
  const effectiveVolume = player.muted ? 0 : player.volume;

  return `
    <div class="player-layout anim-enter">
      <!-- Video Stage -->
      <div
        id="player-stage"
        class="player-stage ${player.fullscreen ? 'is-fullscreen' : ''}"
        data-channel-id="${escapeHtml(channel.id)}"
      >
        <div class="player-video-surface" style="filter: brightness(${brightnessCss});">
          <div class="player-channel-badge ${getLogoStageClass(channel)}">
            ${renderChannelLogoMarkup(channel)}
          </div>
          <div style="display:flex;align-items:center;gap:8px;">
            ${
              channel.isLive
                ? `<span class="live-indicator"><span class="live-indicator__dot"></span>${t(lang, 'live')}</span>`
                : ''
            }
            <span style="font-size:0.82rem;color:rgba(255,255,255,0.8);font-weight:600;">
              ${escapeHtml(settings.quality)}
            </span>
          </div>
          <p class="player-stream-status">
            ${
              player.isPlaying
                ? channel.streamUrl
                  ? 'Reprodução pronta via motor nativo'
                  : 'Reprodução ativa · Camada visual ligada ao player nativo Android'
                : 'Em pausa'
            }
          </p>
        </div>

        <!-- Gesture Visual OSD (Brightness / Volume / Play-Pause) -->
        ${
          player.osd
            ? `
          <div class="player-osd" role="status">
            ${
              player.osd.type === 'brightness'
                ? `${icons.sun}<div class="player-osd__bar"><div class="player-osd__fill" style="width:${player.brightness}%"></div></div><span class="tabular-nums">${Math.round(player.brightness)}%</span>`
                : player.osd.type === 'volume'
                  ? `${effectiveVolume === 0 ? icons.volumeMute : icons.volume}<div class="player-osd__bar"><div class="player-osd__fill" style="width:${effectiveVolume}%"></div></div><span class="tabular-nums">${Math.round(effectiveVolume)}%</span>`
                  : `${player.isPlaying ? icons.play : icons.pause}<span>${player.isPlaying ? 'A reproduzir' : 'Em pausa'}</span>`
            }
          </div>`
            : ''
        }

        <!-- Lock Mode Floating Unlock Button -->
        ${
          player.locked
            ? `
          <button
            type="button"
            class="player-unlock-fab"
            data-action="player-toggle-lock"
            aria-label="Desbloquear controlos"
          >
            ${icons.unlock}
            <span>Desbloquear</span>
          </button>`
            : ''
        }

        <!-- Controls Overlay -->
        <div class="player-controls ${player.controlsVisible && !player.locked ? '' : 'is-hidden'}">
          <div class="player-controls__top">
            <div class="player-controls__channel">
              <button
                type="button"
                class="icon-btn"
                style="color:#ffffff;"
                data-action="exit-player"
                aria-label="Voltar"
              >
                ${icons.back}
              </button>
              <span class="player-controls__channel-name">${escapeHtml(channel.name)}</span>
            </div>

            <div class="player-controls__group">
              <button
                type="button"
                class="icon-btn"
                style="color:${isFav ? 'var(--brand-red-bright)' : '#ffffff'};"
                data-action="toggle-favorite"
                data-channel-id="${escapeHtml(channel.id)}"
                aria-label="${isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}"
              >
                ${isFav ? icons.heartFilled : icons.heartOutline}
              </button>
              <button
                type="button"
                class="icon-btn"
                style="color:#ffffff;"
                data-action="player-toggle-lock"
                aria-label="Bloquear controlos"
              >
                ${icons.lock}
              </button>
            </div>
          </div>

          <div class="player-controls__center">
            <button
              type="button"
              class="player-play-btn"
              data-action="player-toggle-play"
              aria-label="${player.isPlaying ? 'Pausar' : 'Reproduzir'}"
            >
              ${player.isPlaying ? icons.pause : icons.play}
            </button>
          </div>

          <div class="player-controls__bottom">
            <div class="player-controls__group">
              ${
                channel.isLive
                  ? `<span class="live-indicator"><span class="live-indicator__dot"></span>${t(lang, 'live')}</span>`
                  : ''
              }
              <span style="font-size:0.75rem;color:rgba(255,255,255,0.72);display:inline-flex;align-items:center;gap:4px;">
                ${icons.sun}
                <span class="tabular-nums">${Math.round(player.brightness)}%</span>
              </span>
            </div>

            <div class="player-controls__group">
              <button
                type="button"
                class="icon-btn"
                style="color:#ffffff;min-width:36px;min-height:36px;"
                data-action="player-toggle-mute"
                aria-label="${player.muted ? 'Ativar som' : 'Silenciar'}"
              >
                ${effectiveVolume === 0 ? icons.volumeMute : icons.volume}
              </button>
              <input
                type="range"
                min="0"
                max="100"
                value="${Math.round(effectiveVolume)}"
                class="player-volume-slider"
                data-action="player-volume-input"
                aria-label="Volume"
              />
              <button
                type="button"
                class="icon-btn"
                style="color:#ffffff;min-width:38px;min-height:38px;"
                data-action="player-toggle-fullscreen"
                aria-label="Ecrã inteiro"
              >
                ${icons.fullscreen}
              </button>
            </div>
          </div>
        </div>
      </div>

      <!-- Details & Program Tabs ("A seguir" + "Outros canais") -->
      <div class="player-details">
        <div class="player-meta-bar">
          <div>
            <h1 style="font-family:var(--font-display);font-size:1.15rem;font-weight:700;">
              ${escapeHtml(channel.name)}
            </h1>
            <p style="font-size:0.82rem;color:var(--text-secondary);">
              ${escapeHtml(channel.countryName)} · ${escapeHtml(channel.categories.join(', '))} · ${escapeHtml(channel.quality)}
            </p>
          </div>
          <button
            type="button"
            class="icon-btn"
            style="color:${isFav ? 'var(--brand-red-bright)' : 'var(--text-primary)'};"
            data-action="toggle-favorite"
            data-channel-id="${escapeHtml(channel.id)}"
            aria-label="${isFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}"
          >
            ${isFav ? icons.heartFilled : icons.heartOutline}
          </button>
        </div>

        <div class="player-tabs" role="tablist">
          <button
            type="button"
            class="player-tab ${player.activeTab === 'upnext' ? 'is-active' : ''}"
            data-action="player-set-tab"
            data-tab="upnext"
            role="tab"
            aria-selected="${player.activeTab === 'upnext'}"
          >
            ${t(lang, 'upNext')}
          </button>
          <button
            type="button"
            class="player-tab ${player.activeTab === 'related' ? 'is-active' : ''}"
            data-action="player-set-tab"
            data-tab="related"
            role="tab"
            aria-selected="${player.activeTab === 'related'}"
          >
            ${t(lang, 'otherChannels')}
          </button>
        </div>

        ${
          player.activeTab === 'upnext'
            ? renderUpNextTab(channel, lang)
            : renderRelatedChannelsTab(related)
        }
      </div>
    </div>
  `;
}

function renderUpNextTab(channel, lang) {
  const epg = channel.epg;
  return `
    <div style="display:flex;flex-direction:column;gap:12px;">
      ${
        epg
          ? `
        <div class="epg-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span style="font-size:0.75rem;font-weight:700;color:var(--brand-red);text-transform:uppercase;">
              ${t(lang, 'nowPlaying')}
            </span>
            <span class="tabular-nums" style="font-size:0.78rem;color:var(--text-secondary);">
              ${escapeHtml(epg.currentTime)}
            </span>
          </div>
          <strong style="font-family:var(--font-display);font-size:0.98rem;">
            ${escapeHtml(epg.current)}
          </strong>
          <div class="epg-progress">
            <div class="epg-progress__fill" style="width:${epg.progress || 50}%"></div>
          </div>
        </div>

        <div class="epg-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span style="font-size:0.75rem;font-weight:700;color:var(--text-secondary);text-transform:uppercase;">
              ${t(lang, 'nextProgram')}
            </span>
            <span class="tabular-nums" style="font-size:0.78rem;color:var(--text-secondary);">
              ${escapeHtml(epg.nextTime)}
            </span>
          </div>
          <strong style="font-family:var(--font-display);font-size:0.94rem;">
            ${escapeHtml(epg.next)}
          </strong>
        </div>`
          : `
        <div class="epg-card">
          <strong style="font-size:0.92rem;">Guia de programação indisponível</strong>
          <p style="font-size:0.84rem;color:var(--text-secondary);">
            Os dados de programação aparecerão assim que estiverem disponíveis para este canal.
          </p>
        </div>`
      }

      <div class="epg-card">
        <p style="font-size:0.86rem;color:var(--text-secondary);line-height:1.5;">
          ${escapeHtml(channel.description)}
        </p>
      </div>
    </div>
  `;
}

function renderRelatedChannelsTab(related) {
  if (!related || related.length === 0) {
    return `<p style="font-size:0.88rem;color:var(--text-secondary);">Sem canais relacionados disponíveis.</p>`;
  }
  return `
    <div style="display:flex;flex-direction:column;gap:10px;">
      ${related
        .map(
          (ch) => `
          <button
            type="button"
            class="related-channel-row"
            data-action="switch-player-channel"
            data-channel-id="${escapeHtml(ch.id)}"
          >
            <div class="related-channel-row__logo ${getLogoStageClass(ch)}">
              ${renderChannelLogoMarkup(ch)}
            </div>
            <div style="flex:1;min-width:0;">
              <div style="font-family:var(--font-display);font-size:0.92rem;font-weight:700;color:var(--text-primary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
                ${escapeHtml(ch.name)}
              </div>
              <div style="font-size:0.76rem;color:var(--text-secondary);">
                ${escapeHtml(ch.countryName)} · ${escapeHtml(ch.quality)}
              </div>
            </div>
            <span style="color:var(--brand-red);">${icons.play}</span>
          </button>`
        )
        .join('')}
    </div>
  `;
}
