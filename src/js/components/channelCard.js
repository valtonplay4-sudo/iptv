// Adaptive Premium Channel Card Component

import { icons } from './logo.js';
import { t } from '../services/i18n.js';

export function renderChannelLogoMarkup(channel) {
  if (channel.logoUrl) {
    const safeAlt = escapeHtml(channel.name);
    const fallbackEncoded = encodeURIComponent(channel.logoSvg || '');
    return `<img src="${escapeHtml(channel.logoUrl)}" alt="${safeAlt}" referrerpolicy="no-referrer" loading="lazy" onerror="this.outerHTML=decodeURIComponent('${fallbackEncoded}')" />`;
  }
  return channel.logoSvg;
}

export function getLogoStageClass(channel) {
  return channel.logoTone === 'dark'
    ? 'channel-logo-stage channel-logo-stage--dark'
    : 'channel-logo-stage channel-logo-stage--light';
}

export function renderChannelCard(channel, { isFavorite = false, grid = false, index = 0, language = 'Português' } = {}) {
  const delay = Math.min(index * 25, 220);
  const stageClass = getLogoStageClass(channel);
  const favClass = isFavorite ? 'channel-card__fav is-saved' : 'channel-card__fav';
  const cardClass = grid ? 'channel-card channel-card--grid' : 'channel-card';

  return `
    <article
      class="${cardClass}"
      style="animation-delay: ${delay}ms"
      data-action="open-player"
      data-channel-id="${escapeHtml(channel.id)}"
      tabindex="0"
      role="button"
      aria-label="${escapeHtml(channel.name)} - ${escapeHtml(channel.countryName)}"
    >
      <div class="channel-card__media">
        <button
          type="button"
          class="${favClass}"
          data-action="toggle-favorite"
          data-channel-id="${escapeHtml(channel.id)}"
          aria-label="${isFavorite ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}"
          aria-pressed="${isFavorite}"
        >
          ${isFavorite ? icons.heartFilled : icons.heartOutline}
        </button>
        <div class="${stageClass}">
          ${renderChannelLogoMarkup(channel)}
        </div>
      </div>

      <div class="channel-card__body">
        <div class="channel-card__live-row">
          ${
            channel.isLive
              ? `<span class="live-indicator"><span class="live-indicator__dot"></span>${t(language, 'live')}</span>`
              : ''
          }
        </div>
        <h3 class="channel-card__title">${escapeHtml(channel.name)}</h3>
        <div class="channel-card__meta">
          <span>${escapeHtml(channel.countryName)}</span>
          <span aria-hidden="true">·</span>
          <span>${escapeHtml(channel.quality)}</span>
        </div>
      </div>
    </article>
  `;
}

export function renderSkeletonCards(count = 6) {
  return Array.from({ length: count })
    .map(
      () => `
      <div class="channel-card" aria-hidden="true">
        <div class="channel-card__media">
          <div class="channel-logo-stage shimmer-box"></div>
        </div>
        <div class="channel-card__body">
          <div class="shimmer-box" style="height:12px;width:45%;border-radius:4px;"></div>
          <div class="shimmer-box" style="height:15px;width:85%;border-radius:4px;margin-top:4px;"></div>
          <div class="shimmer-box" style="height:12px;width:60%;border-radius:4px;margin-top:2px;"></div>
        </div>
      </div>`
    )
    .join('');
}

export function escapeHtml(str) {
  return String(str ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
