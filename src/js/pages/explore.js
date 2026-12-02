// Explorar Page — Multi-Select Countries (with Official Flags) & Categories

import { COUNTRIES } from '../data/countries.js';
import { EXPLORE_CATEGORIES, getCategoryIconSvg } from '../data/categories.js';
import { channelProvider } from '../services/channelProvider.js';
import { icons } from '../components/logo.js';
import { escapeHtml } from '../components/channelCard.js';
import { t } from '../services/i18n.js';

export function renderExplorePage(state) {
  const { draftFilters, showAllCountries, settings } = state;
  const lang = settings.language;

  const visibleCountries = showAllCountries ? COUNTRIES : COUNTRIES.slice(0, 4);
  const matchingCount = channelProvider.filterChannels({
    countries: draftFilters.countries,
    categories: draftFilters.categories
  }).length;

  return `
    <div class="page-container explore-page anim-enter">
      <!-- Countries Section -->
      <section aria-label="${t(lang, 'countries')}">
        <div class="explore-section-head">
          <h2>${t(lang, 'countries')}</h2>
          <div style="display:flex;align-items:center;gap:10px;">
            <button
              type="button"
              class="channel-section__see-all"
              data-action="select-all-countries"
            >
              ${t(lang, 'allCountries')}
            </button>
            <button
              type="button"
              class="channel-section__see-all"
              data-action="toggle-show-all-countries"
            >
              <span>${showAllCountries ? 'Ver menos' : t(lang, 'seeAll')}</span>
              ${icons.chevronRight}
            </button>
          </div>
        </div>

        <div class="countries-grid">
          ${visibleCountries
            .map((country) => {
              const selected = draftFilters.countries.includes(country.id);
              return `
                <button
                  type="button"
                  class="country-tile ${selected ? 'is-selected' : ''}"
                  data-action="toggle-draft-country"
                  data-country-id="${escapeHtml(country.id)}"
                  aria-pressed="${selected}"
                >
                  <div class="country-tile__flag">${country.flagSvg}</div>
                  <span class="country-tile__name">${escapeHtml(showAllCountries ? country.name : country.shortName)}</span>
                </button>
              `;
            })
            .join('')}
        </div>
      </section>

      <!-- Categories Section -->
      <section aria-label="${t(lang, 'categories')}">
        <div class="explore-section-head">
          <h2>${t(lang, 'categories')}</h2>
          <button
            type="button"
            class="channel-section__see-all"
            data-action="select-all-categories"
          >
            ${t(lang, 'allCategories')}
          </button>
        </div>

        <div class="categories-grid">
          ${EXPLORE_CATEGORIES.map((cat) => {
            const selected = draftFilters.categories.includes(cat.id);
            return `
              <button
                type="button"
                class="category-tile ${selected ? 'is-selected' : ''}"
                data-action="toggle-draft-category"
                data-category-id="${escapeHtml(cat.id)}"
                aria-pressed="${selected}"
              >
                <div class="category-tile__icon" style="color:${selected ? '#FFFFFF' : cat.color};">
                  ${getCategoryIconSvg(cat.icon)}
                </div>
                <span class="category-tile__label">${escapeHtml(cat.label)}</span>
              </button>
            `;
          }).join('')}
        </div>
      </section>

      <!-- Bottom Actions -->
      <div class="explore-actions">
        <button type="button" class="btn btn--secondary" data-action="clear-draft-filters">
          ${t(lang, 'clear')}
        </button>
        <button type="button" class="btn btn--primary" data-action="apply-explore-filters">
          ${icons.check}
          <span>${t(lang, 'applyFilters')} (${matchingCount})</span>
        </button>
      </div>
    </div>
  `;
}
