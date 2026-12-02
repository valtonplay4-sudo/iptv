// Persistent LocalStorage State Manager for C+

const STORAGE_KEYS = {
  FAVORITES: 'cplus_favorites_v1',
  HISTORY: 'cplus_history_v1',
  SETTINGS: 'cplus_settings_v1',
  PROFILE: 'cplus_profile_v1',
  FILTERS: 'cplus_filters_v1',
  NOTIFICATIONS: 'cplus_notifications_v1'
};

export const DEFAULT_SETTINGS = {
  quality: 'Auto',
  autoplay: true,
  notifications: true,
  language: 'Português',
  theme: 'Escuro'
};

export const DEFAULT_PROFILE = {
  name: 'Valton Play',
  email: 'valtonplay4@gmail.com',
  accountStatus: 'Premium',
  isPremium: true,
  signedIn: true
};

export const DEFAULT_FILTERS = {
  countries: [],
  categories: []
};

const DEFAULT_NOTIFICATIONS = [
  {
    id: 'n1',
    title: 'Liga das Nações em direto',
    body: 'Acompanhe a transmissão de Desporto em Full HD.',
    time: 'Hoje · 19:00',
    read: false
  },
  {
    id: 'n2',
    title: 'Novos canais disponíveis',
    body: 'Foram adicionados novos canais de Documentários e Séries.',
    time: 'Ontem · 14:20',
    read: true
  }
];

function safeRead(key, fallback) {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return structuredClone(fallback);
    const parsed = JSON.parse(raw);
    return parsed ?? structuredClone(fallback);
  } catch {
    return structuredClone(fallback);
  }
}

function safeWrite(key, value) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota errors in restricted WebView environments
  }
}

export const storage = {
  getFavorites() {
    return safeRead(STORAGE_KEYS.FAVORITES, []);
  },
  saveFavorites(list) {
    safeWrite(STORAGE_KEYS.FAVORITES, list);
  },

  getHistory() {
    return safeRead(STORAGE_KEYS.HISTORY, []);
  },
  saveHistory(list) {
    safeWrite(STORAGE_KEYS.HISTORY, list);
  },

  getSettings() {
    return { ...DEFAULT_SETTINGS, ...safeRead(STORAGE_KEYS.SETTINGS, DEFAULT_SETTINGS) };
  },
  saveSettings(settings) {
    safeWrite(STORAGE_KEYS.SETTINGS, settings);
  },

  getProfile() {
    return { ...DEFAULT_PROFILE, ...safeRead(STORAGE_KEYS.PROFILE, DEFAULT_PROFILE) };
  },
  saveProfile(profile) {
    safeWrite(STORAGE_KEYS.PROFILE, profile);
  },

  getFilters() {
    return { ...DEFAULT_FILTERS, ...safeRead(STORAGE_KEYS.FILTERS, DEFAULT_FILTERS) };
  },
  saveFilters(filters) {
    safeWrite(STORAGE_KEYS.FILTERS, filters);
  },

  getNotifications() {
    return safeRead(STORAGE_KEYS.NOTIFICATIONS, DEFAULT_NOTIFICATIONS);
  },
  saveNotifications(items) {
    safeWrite(STORAGE_KEYS.NOTIFICATIONS, items);
  }
};
