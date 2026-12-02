// Favoritos Page — Empty State Illustration & Persisted Favorite Channels

import { channelProvider } from '../services/channelProvider.js';
import { icons } from '../components/logo.js';
import { renderChannelCard } from '../components/channelCard.js';
import { t } from '../services/i18n.js';

export function renderFavoritesPage(state) {
  const { favorites, settings } = state;
  const lang = settings.language;

  const savedChannels = favorites
    .map((id) => channelProvider.getById(id))
    .filter(Boolean);

  if (savedChannels.length === 0) {
    return `
      <div class="page-container anim-enter">
        <div class="empty-state">
          <div class="empty-state__art" aria-hidden="true">
            <svg viewBox="0 0 180 140" fill="none" xmlns="http://www.w3.org/2000/svg">
              <ellipse cx="90" cy="122" rx="54" ry="8" fill="rgba(229,9,20,0.18)"/>
              <rect x="28" y="22" width="124" height="84" rx="14" fill="#181820" stroke="rgba(255,255,255,0.16)" stroke-width="2"/>
              <rect x="36" y="30" width="108" height="68" rx="9" fill="#0B0B0F"/>
              <path d="M90 83s-19-12.2-23.5-23.5C63.2 51.2 68.8 43 77.2 43c5 0 9.4 2.7 12.8 6.8C93.4 45.7 97.8 43 102.8 43c8.4 0 14 8.2 10.7 16.5C109 70.8 90 83 90 83Z" fill="#E50914"/>
              <rect x="74" y="106" width="32" height="10" rx="3" fill="#23232D"/>
              <rect x="58" y="115" width="64" height="5" rx="2.5" fill="#2D2D38"/>
              <circle cx="152" cy="18" r="2.2" fill="#E50914"/>
              <circle cx="22" cy="34" r="1.8" fill="rgba(255,255,255,0.4)"/>
            </svg>
          </div>
          <h1 class="empty-state__title">${t(lang, 'noFavoritesTitle')}</h1>
          <p class="empty-state__desc">${t(lang, 'noFavoritesDesc')}</p>
          <button type="button" class="btn btn--primary" data-action="navigate" data-route="explore">
            ${icons.play}
            <span>${t(lang, 'exploreChannels')}</span>
          </button>
        </div>
      </div>
    `;
  }

  return `
    <div class="page-container anim-enter" style="padding-top: 14px;">
      <div class="channel-section__header">
        <h2 class="channel-section__title">
          <span>Canais guardados</span>
          <span class="channel-section__count tabular-nums">(${savedChannels.length})</span>
        </h2>
      </div>
      <div class="channels-grid">
        ${savedChannels
          .map((ch, idx) =>
            renderChannelCard(ch, {
              isFavorite: true,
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
