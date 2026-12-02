// Histórico Page — Recently Watched Channels, Watch Duration, Context Options & Clear All

import { channelProvider } from '../services/channelProvider.js';
import { icons } from '../components/logo.js';
import {
  renderChannelLogoMarkup,
  getLogoStageClass,
  escapeHtml
} from '../components/channelCard.js';
import { t } from '../services/i18n.js';

export function formatHistoryTimestamp(isoString) {
  if (!isoString) return 'Agora';
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) return 'Recentemente';

  const now = new Date();
  const isToday =
    date.getDate() === now.getDate() &&
    date.getMonth() === now.getMonth() &&
    date.getFullYear() === now.getFullYear();

  const hours = String(date.getHours()).padStart(2, '0');
  const mins = String(date.getMinutes()).padStart(2, '0');

  if (isToday) {
    return `Hoje · ${hours}:${mins}`;
  }
  const day = String(date.getDate()).padStart(2, '0');
  const month = String(date.getMonth() + 1).padStart(2, '0');
  return `${day}/${month} · ${hours}:${mins}`;
}

export function formatDuration(seconds = 0) {
  const safeSec = Math.max(0, Math.floor(seconds));
  const h = Math.floor(safeSec / 3600);
  const m = Math.floor((safeSec % 3600) / 60);
  const s = safeSec % 60;
  return [h, m, s].map((v) => String(v).padStart(2, '0')).join(':');
}

export function renderHistoryPage(state) {
  const { history, openHistoryMenuId, settings } = state;
  const lang = settings.language;

  if (!history || history.length === 0) {
    return `
      <div class="page-container anim-enter">
        <div class="empty-state">
          <div style="width:68px;height:68px;border-radius:999px;background:var(--bg-surface);border:1px solid var(--border-strong);display:flex;align-items:center;justify-content:center;color:var(--text-secondary);">
            ${icons.history}
          </div>
          <h1 class="empty-state__title">${t(lang, 'noHistoryTitle')}</h1>
          <p class="empty-state__desc">${t(lang, 'noHistoryDesc')}</p>
          <button type="button" class="btn btn--primary" data-action="navigate" data-route="home">
            ${icons.play}
            <span>${t(lang, 'exploreChannels')}</span>
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="page-container history-page anim-enter">
      <h2 class="history-subtitle">${t(lang, 'recentChannels')}</h2>

      <div class="history-list">
        ${history
          .map((entry) => {
            const channel = channelProvider.getById(entry.channelId);
            if (!channel) return '';
            const menuOpen = openHistoryMenuId === entry.id;

            return `
              <div class="history-row">
                <button
                  type="button"
                  class="history-row__play"
                  data-action="open-player"
                  data-channel-id="${escapeHtml(channel.id)}"
                  aria-label="Reproduzir ${escapeHtml(channel.name)} novamente"
                >
                  ${icons.play}
                </button>

                <div
                  class="history-row__logo ${getLogoStageClass(channel)}"
                  data-action="open-player"
                  data-channel-id="${escapeHtml(channel.id)}"
                  style="cursor:pointer;"
                >
                  ${renderChannelLogoMarkup(channel)}
                </div>

                <div
                  class="history-row__info"
                  data-action="open-player"
                  data-channel-id="${escapeHtml(channel.id)}"
                  style="cursor:pointer;"
                >
                  <div class="history-row__name">${escapeHtml(channel.name)}</div>
                  <div class="history-row__meta">
                    <span>${escapeHtml(formatHistoryTimestamp(entry.watchedAt))}</span>
                    ${
                      entry.durationSec > 0
                        ? `<span class="tabular-nums">${formatDuration(entry.durationSec)}</span>`
                        : ''
                    }
                  </div>
                </div>

                <div class="history-row__menu">
                  <button
                    type="button"
                    class="icon-btn"
                    data-action="toggle-history-menu"
                    data-entry-id="${escapeHtml(entry.id)}"
                    aria-label="Mais opções"
                    aria-expanded="${menuOpen}"
                  >
                    ${icons.moreVertical}
                  </button>

                  ${
                    menuOpen
                      ? `
                    <div class="context-menu" role="menu">
                      <button
                        type="button"
                        class="context-menu__item"
                        data-action="open-player"
                        data-channel-id="${escapeHtml(channel.id)}"
                      >
                        ${icons.play}
                        <span>Reproduzir novamente</span>
                      </button>
                      <button
                        type="button"
                        class="context-menu__item context-menu__item--danger"
                        data-action="remove-history-item"
                        data-entry-id="${escapeHtml(entry.id)}"
                      >
                        ${icons.trash}
                        <span>Remover registo</span>
                      </button>
                    </div>`
                      : ''
                  }
                </div>
              </div>
            `;
          })
          .join('')}
      </div>

      <button
        type="button"
        class="btn btn--secondary btn--full"
        data-action="clear-history"
        style="margin-top: 8px;"
      >
        ${icons.trash}
        <span>${t(lang, 'clearHistory')}</span>
      </button>
    </div>
  `;
}
