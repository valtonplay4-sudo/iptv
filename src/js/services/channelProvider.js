// Channel Provider & IPTV.org Integration Layer
// Keeps UI independent from data source. Uses demo dataset when no live IPTV.org feed is loaded.

import { DEMO_CHANNELS } from '../data/channels.js';
import { getCountryById } from '../data/countries.js';

let activeChannels = [...DEMO_CHANNELS];
let dataSourceMode = 'demo'; // 'demo' | 'iptv-org' | 'native'

export const channelProvider = {
  getAll() {
    return activeChannels;
  },

  getSourceMode() {
    return dataSourceMode;
  },

  getById(id) {
    return activeChannels.find((ch) => ch.id === id) || null;
  },

  getFeatured() {
    const featured = activeChannels.filter((ch) => ch.featured);
    return featured.length > 0 ? featured : activeChannels.slice(0, 4);
  },

  filterChannels({ countries = [], categories = [], query = '' } = {}) {
    const normalizedQuery = query.trim().toLowerCase();
    return activeChannels.filter((ch) => {
      if (countries.length > 0 && !countries.includes(ch.countryId)) {
        return false;
      }
      if (categories.length > 0) {
        const hasCat = ch.categories.some((c) => categories.includes(c));
        if (!hasCat) return false;
      }
      if (normalizedQuery) {
        const haystack = [
          ch.name,
          ch.countryName,
          ch.quality,
          ...ch.categories
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(normalizedQuery)) return false;
      }
      return true;
    });
  },

  getByCategory(categoryId, filters = {}) {
    const base = this.filterChannels({
      countries: filters.countries || [],
      categories: filters.categories || [],
      query: filters.query || ''
    });
    if (categoryId === 'ALL') return base;
    return base.filter((ch) => ch.categories.includes(categoryId));
  },

  getRelated(channel, limit = 10) {
    if (!channel) return [];
    const primaryCat = channel.categories[0];
    const related = activeChannels.filter(
      (ch) =>
        ch.id !== channel.id &&
        (ch.categories.includes(primaryCat) || ch.countryId === channel.countryId)
    );
    return related.slice(0, limit);
  },

  // Inject real channels from Android native layer or external JSON
  setExternalChannels(externalList, mode = 'native') {
    if (!Array.isArray(externalList) || externalList.length === 0) return;
    activeChannels = externalList.map((item, idx) => normalizeExternalChannel(item, idx));
    dataSourceMode = mode;
  },

  // Adapter ready for IPTV.org public JSON API (channels + streams) without inventing URLs
  async loadFromIPTVOrg({ channelsUrl, streamsUrl }) {
    if (!channelsUrl || !streamsUrl) {
      throw new Error('URLs de fonte IPTV.org não fornecidas.');
    }
    const [channelsRes, streamsRes] = await Promise.all([
      fetch(channelsUrl),
      fetch(streamsUrl)
    ]);
    if (!channelsRes.ok || !streamsRes.ok) {
      throw new Error('Falha ao carregar dados da fonte IPTV.org.');
    }
    const [rawChannels, rawStreams] = await Promise.all([
      channelsRes.json(),
      streamsRes.json()
    ]);

    const streamMap = new Map();
    for (const s of rawStreams) {
      if (s && s.channel && s.url && !streamMap.has(s.channel)) {
        streamMap.set(s.channel, s);
      }
    }

    const mapped = [];
    for (const ch of rawChannels) {
      const stream = streamMap.get(ch.id);
      if (!stream) continue;
      mapped.push(
        normalizeExternalChannel(
          {
            id: ch.id,
            name: ch.name,
            countryId: ch.country || 'OTHER',
            categories: mapIPTVOrgCategories(ch.categories),
            logoUrl: ch.logo || null,
            streamUrl: stream.url,
            quality: stream.quality || 'HD',
            isLive: true,
            isDemo: false
          },
          mapped.length
        )
      );
    }

    if (mapped.length > 0) {
      activeChannels = mapped;
      dataSourceMode = 'iptv-org';
    }
    return mapped.length;
  },

  // Parse M3U playlists passed by Android WebView or IPTV.org
  parseM3UPlaylist(m3uText) {
    if (!m3uText || typeof m3uText !== 'string') return [];
    const lines = m3uText.split(/\r?\n/);
    const parsed = [];
    let currentMeta = null;

    for (const rawLine of lines) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith('#EXTINF:')) {
        const nameMatch = line.split(',').slice(1).join(',').trim();
        const logoMatch = line.match(/tvg-logo="([^"]*)"/i);
        const groupMatch = line.match(/group-title="([^"]*)"/i);
        const countryMatch = line.match(/tvg-country="([^"]*)"/i);
        currentMeta = {
          name: nameMatch || 'Canal',
          logoUrl: logoMatch ? logoMatch[1] : null,
          categories: groupMatch ? [groupMatch[1]] : ['Variedades'],
          countryId: countryMatch ? countryMatch[1].toUpperCase() : 'OTHER'
        };
      } else if (!line.startsWith('#') && currentMeta) {
        parsed.push(
          normalizeExternalChannel(
            {
              ...currentMeta,
              streamUrl: line,
              isLive: true,
              isDemo: false
            },
            parsed.length
          )
        );
        currentMeta = null;
      }
    }
    return parsed;
  }
};

function mapIPTVOrgCategories(rawCats) {
  if (!Array.isArray(rawCats) || rawCats.length === 0) return ['Variedades'];
  const map = {
    sports: 'Desporto',
    movies: 'Filmes',
    kids: 'Infantil',
    news: 'Notícias',
    music: 'Música',
    series: 'Séries',
    documentary: 'Documentários',
    entertainment: 'Variedades'
  };
  return rawCats.map((c) => map[String(c).toLowerCase()] || 'Variedades');
}

function normalizeExternalChannel(raw, idx) {
  const country = getCountryById(raw.countryId || 'OTHER');
  const initials = String(raw.name || 'TV')
    .replace(/[^A-Za-z0-9]/g, '')
    .slice(0, 6)
    .toUpperCase();

  return {
    id: raw.id || `ext-${idx}`,
    name: raw.name || `Canal ${idx + 1}`,
    countryId: country.id,
    countryName: country.name,
    categories: Array.isArray(raw.categories) && raw.categories.length ? raw.categories : ['Variedades'],
    quality: raw.quality || 'HD',
    isLive: raw.isLive !== false,
    featured: Boolean(raw.featured),
    logoTone: raw.logoTone || 'light',
    logoUrl: raw.logoUrl || null,
    logoSvg:
      raw.logoSvg ||
      `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg"><text x="90" y="58" text-anchor="middle" fill="#111115" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="26">${initials}</text></svg>`,
    description: raw.description || `${raw.name} · Transmissão ${country.name}`,
    epg: raw.epg || null,
    isDemo: Boolean(raw.isDemo),
    streamUrl: raw.streamUrl || null
  };
}
