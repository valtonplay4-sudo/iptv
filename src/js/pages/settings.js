// Configurações Page — Functional Persistent Controls

import { icons } from '../components/logo.js';
import { escapeHtml } from '../components/channelCard.js';
import { renderAboutView } from './profile.js';

export function renderSettingsPage(state) {
  const { settings, settingsSubView } = state;

  if (settingsSubView === 'about') {
    return renderAboutView();
  }

  return `
    <div class="settings-page anim-enter">
      <div class="menu-list">
        <!-- Video Quality -->
        <button type="button" class="menu-row" data-action="open-setting-sheet" data-setting="quality">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.tv}</span>
            <span class="menu-row__label">Qualidade de Vídeo</span>
          </span>
          <span class="menu-row__right">
            <span>${escapeHtml(settings.quality)}</span>
            ${icons.chevronRight}
          </span>
        </button>

        <!-- Autoplay Toggle -->
        <div class="menu-row">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.playCircle}</span>
            <span class="menu-row__label">Reprodução Automática</span>
          </span>
          <button
            type="button"
            class="toggle-switch ${settings.autoplay ? 'is-on' : ''}"
            data-action="toggle-setting"
            data-setting="autoplay"
            role="switch"
            aria-checked="${settings.autoplay}"
            aria-label="Reprodução Automática"
          ></button>
        </div>

        <!-- Notifications Toggle -->
        <div class="menu-row">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.bell}</span>
            <span class="menu-row__label">Notificações</span>
          </span>
          <button
            type="button"
            class="toggle-switch ${settings.notifications ? 'is-on' : ''}"
            data-action="toggle-setting"
            data-setting="notifications"
            role="switch"
            aria-checked="${settings.notifications}"
            aria-label="Notificações"
          ></button>
        </div>

        <!-- Language -->
        <button type="button" class="menu-row" data-action="open-setting-sheet" data-setting="language">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.globe}</span>
            <span class="menu-row__label">Idioma</span>
          </span>
          <span class="menu-row__right">
            <span>${escapeHtml(settings.language)}</span>
            ${icons.chevronRight}
          </span>
        </button>

        <!-- Theme -->
        <button type="button" class="menu-row" data-action="open-setting-sheet" data-setting="theme">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.sun}</span>
            <span class="menu-row__label">Tema</span>
          </span>
          <span class="menu-row__right">
            <span>${escapeHtml(settings.theme)}</span>
            ${icons.chevronRight}
          </span>
        </button>

        <!-- App Info -->
        <button type="button" class="menu-row" data-action="open-settings-about">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.info}</span>
            <span class="menu-row__label">Informações da aplicação</span>
          </span>
          <span class="menu-row__right">
            <span class="tabular-nums">v1.0.0</span>
            ${icons.chevronRight}
          </span>
        </button>

        <!-- Rate Play Store -->
        <button type="button" class="menu-row" data-action="rate-play-store">
          <span class="menu-row__left">
            <span class="menu-row__icon" style="color:var(--brand-gold);">${icons.star}</span>
            <span class="menu-row__label">Avaliar na Play Store</span>
          </span>
          <span class="menu-row__right">${icons.chevronRight}</span>
        </button>

        <!-- Share App -->
        <button type="button" class="menu-row" data-action="share-app">
          <span class="menu-row__left">
            <span class="menu-row__icon">${icons.share}</span>
            <span class="menu-row__label">Partilhar aplicação</span>
          </span>
          <span class="menu-row__right">${icons.chevronRight}</span>
        </button>
      </div>

      <!-- Reset Settings -->
      <button type="button" class="btn btn--secondary btn--full" data-action="reset-settings">
        ${icons.refresh}
        <span>Redefinir Definições</span>
      </button>
    </div>
  `;
}

export function renderSettingSelectorSheet(settingKey, currentValue) {
  const configs = {
    quality: {
      title: 'Qualidade de Vídeo',
      options: ['Auto', '1080p Full HD', '720p HD', '480p SD', '360p Economia']
    },
    language: {
      title: 'Idioma da Interface',
      options: ['Português', 'English', 'Español', 'Français']
    },
    theme: {
      title: 'Tema da Aplicação',
      options: ['Escuro', 'Claro']
    }
  };

  const cfg = configs[settingKey];
  if (!cfg) return '';

  return `
    <div class="sheet-backdrop" data-action="close-sheet">
      <div class="sheet-panel" onclick="event.stopPropagation()">
        <div class="sheet-handle"></div>
        <div style="display:flex;align-items:center;justify-content:space-between;">
          <h2 style="font-family:var(--font-display);font-size:1.05rem;font-weight:700;">${escapeHtml(cfg.title)}</h2>
          <button type="button" class="icon-btn" data-action="close-sheet" aria-label="Fechar">${icons.close}</button>
        </div>
        <div class="menu-list">
          ${cfg.options
            .map((opt) => {
              const active = opt === currentValue;
              return `
                <button
                  type="button"
                  class="menu-row"
                  data-action="select-setting-option"
                  data-setting="${escapeHtml(settingKey)}"
                  data-value="${escapeHtml(opt)}"
                >
                  <span class="menu-row__label" style="font-weight:${active ? 700 : 500};color:${active ? 'var(--brand-red)' : 'var(--text-primary)'};">
                    ${escapeHtml(opt)}
                  </span>
                  <span class="menu-row__right" style="color:var(--brand-red);">
                    ${active ? icons.check : ''}
                  </span>
                </button>
              `;
            })
            .join('')}
        </div>
      </div>
    </div>
  `;
}
