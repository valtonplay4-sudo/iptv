// Category Definitions for Home Sections & Explorar Multi-Select Grid

export const HOME_CATEGORIES = [
  { id: 'Desporto', label: 'Desporto' },
  { id: 'Filmes', label: 'Filmes' },
  { id: 'Novelas', label: 'Novelas' },
  { id: 'Infantil', label: 'Infantil' },
  { id: 'Notícias', label: 'Notícias' },
  { id: 'Música', label: 'Música' },
  { id: 'Séries', label: 'Séries' },
  { id: 'Documentários', label: 'Documentários' }
];

export const EXPLORE_CATEGORIES = [
  { id: 'Desporto', label: 'Desporto', color: '#E2E8F0', icon: 'sports' },
  { id: 'Filmes', label: 'Filmes', color: '#93C5FD', icon: 'film' },
  { id: 'Novelas', label: 'Novelas', color: '#FDA4AF', icon: 'drama' },
  { id: 'Infantil', label: 'Infantil', color: '#FDBA74', icon: 'kids' },
  { id: 'Notícias', label: 'Notícias', color: '#60A5FA', icon: 'news' },
  { id: 'Música', label: 'Música', color: '#C084FC', icon: 'music' },
  { id: 'Séries', label: 'Séries', color: '#38BDF8', icon: 'series' },
  { id: 'Documentários', label: 'Documentários', color: '#4ADE80', icon: 'docs' },
  { id: 'Variedades', label: 'Variedades', color: '#FACC15', icon: 'variety' }
];

export function getCategoryIconSvg(iconName) {
  const icons = {
    sports: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v4l3.5 2.5L14 14h-4l-1.5-4.5L12 7"/><path d="M3.6 9.5 8.5 9.5M20.4 9.5 15.5 9.5M7 19.5l3-5.5M17 19.5l-3-5.5"/></svg>`,
    film: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="4" width="18" height="16" rx="2"/><path d="M7 4v16M17 4v16M3 9h4M3 15h4M17 9h4M17 15h4"/></svg>`,
    drama: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4 11h16v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8Z"/><path d="m4 7 16-3 1 4-16 3Z"/><path d="m9 6 2 4M15 5l2 4"/></svg>`,
    kids: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="7.5" cy="7.5" r="2.5"/><circle cx="16.5" cy="7.5" r="2.5"/><circle cx="12" cy="13.5" r="6"/><circle cx="10" cy="12.5" r=".7" fill="currentColor"/><circle cx="14" cy="12.5" r=".7" fill="currentColor"/><path d="M10.5 16c.8.7 2.2.7 3 0"/></svg>`,
    news: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a13.5 13.5 0 0 1 0 18"/><path d="M12 3a13.5 13.5 0 0 0 0 18"/></svg>`,
    music: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18V5l10-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="16" cy="16" r="3"/></svg>`,
    series: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="6" width="18" height="13" rx="2"/><path d="m8 3 4 3 4-3"/><path d="m10 10 5 2.5-5 2.5Z"/></svg>`,
    docs: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="6 4 20 12 6 20 6 4"/></svg>`,
    variety: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="12 3 14.9 8.9 21.4 9.8 16.7 14.4 17.8 20.9 12 17.8 6.2 20.9 7.3 14.4 2.6 9.8 9.1 8.9 12 3"/></svg>`
  };
  return icons[iconName] || icons.variety;
}
