// Home Page — Hero Channel Logo Spotlight & Unlimited Category Carousels

import { HOME_CATEGORIES } from '../data/categories.js';
import { getCountryById } from '../data/countries.js';
import { channelProvider } from '../services/channelProvider.js';
import { icons } from '../components/logo.js';
import {
  renderChannelCard,
  renderChannelLogoMarkup,
  getLogoStageClass,
  escapeHtml
} from '../components/channelCard.js';
import { t } from '../services/i18n.js';

export function renderHomePage(state) {
  const { favorites, filters, heroIndex, selectedHomeCategory, settings } = state;
  const lang = settings.language;

  // If user clicked "Ver tudo >" on a specific category, render full category grid view
  if (selectedHomeCategory) {
    const isAll = selectedHomeCategory === 'ALL';
    const title = isAll ? t(lang, 'allChannels') : selectedHomeCategory;
    const channels = channelProvider.getByCategory(selectedHomeCategory, filters);

    return `
      <div class="page-container anim-enter" style="padding-bottom: 24px;">
        <div class="channel-section__header" style="padding-top: 16px;">
          <div style="display:flex;align-items:center;gap:10px;">
            <button type="button" class="icon-btn" data-action="close-category-view" aria-label="Voltar">
              ${icons.back}
            </button>
            <h1 class="channel-section__title" style="font-size:1.2rem;">
              ${escapeHtml(title)}
              <span class="channel-section__count">(${channels.length})</span>
            </h1>
          </div>
        </div>
        ${
          channels.length > 0
            ? `<div class="channels-grid">
                ${channels
                  .map((ch, idx) =>
                    renderChannelCard(ch, {
                      isFavorite: favorites.includes(ch.id),
                      grid: true,
                      index: idx,
                      language: lang
                    })
                  )
                  .join('')}
              </div>`
            : `<div class="empty-state">
                <p class="empty-state__title">Nenhum canal encontrado</p>
                <p class="empty-state__desc">Tente ajustar os filtros em Explorar.</p>
                <button type="button" class="btn btn--primary" data-action="clear-active-filters">Limpar filtros</button>
              </div>`
        }
      </div>
    `;
  }

  // Hero Spotlight uses channel logos only (never random photos of people)
  const featuredPool = channelProvider.filterChannels({
    countries: filters.countries,
    categories: filters.categories
  });
  const heroChannels =
    featuredPool.filter((c) => c.featured).length > 0
      ? featuredPool.filter((c) => c.featured)
      : featuredPool.slice(0, 4);

  const safeHeroIndex = heroChannels.length > 0 ? heroIndex % heroChannels.length : 0;
  const heroChannel = heroChannels[safeHeroIndex] || channelProvider.getAll()[0];
  const heroIsFav = heroChannel ? favorites.includes(heroChannel.id) : false;

  const hasFilters = filters.countries.length > 0 || filters.categories.length > 0;
  const filterLabels = [
    ...filters.countries.map((c) => getCountryById(c).name),
    ...filters.categories
  ];

  // Build Category Sections (without artificial limits on item counts!)
  const sectionsHtml = HOME_CATEGORIES.map((cat) => {
    // If categories filter is active and doesn't include this category, omit empty section
    if (filters.categories.length > 0 && !filters.categories.includes(cat.id)) {
      return '';
    }
    const items = channelProvider.getByCategory(cat.id, filters);
    if (items.length === 0) return '';

    return renderCarouselSection({
      id: cat.id,
      title: cat.label,
      items,
      favorites,
      language: lang
    });
  }).join('');

  // "Todos os Canais" section (shows every channel matching active filters)
  const allChannels = channelProvider.getByCategory('ALL', filters);
  const allSectionHtml =
    allChannels.length > 0
      ? renderCarouselSection({
          id: 'ALL',
          title: t(lang, 'allChannels'),
          items: allChannels,
          favorites,
          language: lang
        })
      : '';

  return `
    <div class="anim-enter">
      ${
        heroChannel
          ? `
        <section class="hero-spotlight" aria-label="Canal em destaque">
          <div class="hero-spotlight__inner">
            <div class="hero-spotlight__info">
              ${
                heroChannel.isLive
                  ? `<span class="live-indicator"><span class="live-indicator__dot"></span>${t(lang, 'live')}</span>`
                  : ''
              }
              <h1 class="hero-spotlight__title">${escapeHtml(heroChannel.name)}</h1>
              <p class="hero-spotlight__subtitle">
                ${escapeHtml(heroChannel.categories[0] || 'TV')} · ${escapeHtml(heroChannel.countryName)} · ${escapeHtml(heroChannel.quality)}
              </p>
              <div class="hero-spotlight__actions">
                <button
                  type="button"
                  class="btn btn--primary hero-spotlight__watch"
                  data-action="open-player"
                  data-channel-id="${escapeHtml(heroChannel.id)}"
                >
                  ${icons.play}
                  <span>${t(lang, 'watchNow')}</span>
                </button>
                <button
                  type="button"
                  class="hero-spotlight__fav ${heroIsFav ? 'is-saved' : ''}"
                  data-action="toggle-favorite"
                  data-channel-id="${escapeHtml(heroChannel.id)}"
                  aria-label="${heroIsFav ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}"
                >
                  ${heroIsFav ? icons.heartFilled : icons.heartOutline}
                </button>
              </div>
            </div>

            <div class="hero-spotlight__logo-wrap">
              <div
                class="hero-spotlight__logo-card ${getLogoStageClass(heroChannel)}"
                data-action="open-player"
                data-channel-id="${escapeHtml(heroChannel.id)}"
                style="cursor:pointer;"
              >
                ${renderChannelLogoMarkup(heroChannel)}
              </div>
            </div>
          </div>

          ${
            heroChannels.length > 1
              ? `
            <div class="hero-dots" role="tablist" aria-label="Destaques">
              ${heroChannels
                .map(
                  (ch, i) => `
                  <button
                    type="button"
                    class="hero-dot ${i === safeHeroIndex ? 'is-active' : ''}"
                    data-action="set-hero-index"
                    data-index="${i}"
                    aria-label="Destaque ${escapeHtml(ch.name)}"
                  ></button>`
                )
                .join('')}
            </div>`
              : ''
          }
        </section>`
          : ''
      }

      <div class="page-container">
        ${
          hasFilters
            ? `
          <div class="active-filters-bar">
            <span style="min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">
              Filtros ativos: <strong>${escapeHtml(filterLabels.join(', '))}</strong>
            </span>
            <button type="button" class="channel-section__see-all" data-action="clear-active-filters">
              Limpar
            </button>
          </div>`
            : ''
        }

        ${sectionsHtml}
        ${allSectionHtml}

        ${
          !sectionsHtml && !allSectionHtml
            ? `
          <div class="empty-state">
            <p class="empty-state__title">Nenhum canal corresponde aos filtros</p>
            <p class="empty-state__desc">Altere os países ou categorias selecionados para ver mais canais.</p>
            <button type="button" class="btn btn--primary" data-action="clear-active-filters">Mostrar todos os canais</button>
          </div>`
            : ''
        }
      </div>
    </div>
  `;
}

function renderCarouselSection({ id, title, items, favorites, language }) {
  return `
    <section class="channel-section" aria-label="${escapeHtml(title)}">
      <div class="channel-section__header">
        <h2 class="channel-section__title">
          <span>${escapeHtml(title)}</span>
          <span class="channel-section__count tabular-nums">(${items.length})</span>
        </h2>
        <button
          type="button"
          class="channel-section__see-all"
          data-action="open-category-view"
          data-category-id="${escapeHtml(id)}"
        >
          <span>${t(language, 'seeAll')}</span>
          ${icons.chevronRight}
        </button>
      </div>

      <div class="carousel-wrapper">
        <button
          type="button"
          class="carousel-nav-btn carousel-nav-btn--prev"
          data-action="scroll-carousel"
          data-direction="prev"
          data-target="track-${escapeHtml(id)}"
          aria-label="Anterior"
        >
          ${icons.chevronLeft}
        </button>

        <div class="carousel-track no-scrollbar" id="track-${escapeHtml(id)}">
          ${items
            .map((ch, idx) =>
              renderChannelCard(ch, {
                isFavorite: favorites.includes(ch.id),
                index: idx,
                language
              })
            )
            .join('')}
        </div>

        <button
          type="button"
          class="carousel-nav-btn carousel-nav-btn--next"
          data-action="scroll-carousel"
          data-direction="next"
          data-target="track-${escapeHtml(id)}"
          aria-label="Seguinte"
        >
          ${icons.chevronRight}
        </button>
      </div>
    </section>
  `;
}
