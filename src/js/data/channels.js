// Channel Demonstration Dataset for C+
// Note: Marked isDemo: true and streamUrl: null (no invented stream URLs).
// Ready to be replaced dynamically via channelProvider / IPTV.org / AndroidBridge.

function makeLogoSvg({
  text,
  sub = '',
  bg = null,
  fg = '#FFFFFF',
  accent = '#E50914',
  fontSize = 26,
  shape = 'clean'
}) {
  const safeText = text.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const safeSub = sub.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  if (shape === 'box') {
    return `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg">
      <rect x="24" y="18" width="132" height="64" rx="10" fill="${accent}"/>
      <text x="90" y="${sub ? 52 : 58}" text-anchor="middle" fill="${fg}" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="${fontSize}" letter-spacing="-0.5">${safeText}</text>
      ${sub ? `<text x="90" y="72" text-anchor="middle" fill="${fg}" opacity="0.92" font-family="DM Sans, sans-serif" font-weight="700" font-size="13" letter-spacing="1.4">${safeSub}</text>` : ''}
    </svg>`;
  }
  if (shape === 'circle') {
    return `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg">
      <circle cx="90" cy="50" r="36" fill="${accent}"/>
      <text x="90" y="${sub ? 50 : 57}" text-anchor="middle" fill="${fg}" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="${fontSize}" letter-spacing="-0.5">${safeText}</text>
      ${sub ? `<text x="90" y="67" text-anchor="middle" fill="${fg}" font-family="DM Sans, sans-serif" font-weight="700" font-size="11">${safeSub}</text>` : ''}
    </svg>`;
  }
  return `<svg viewBox="0 0 180 100" xmlns="http://www.w3.org/2000/svg">
    ${bg ? `<rect x="8" y="8" width="164" height="84" rx="12" fill="${bg}"/>` : ''}
    <text x="90" y="${sub ? 48 : 58}" text-anchor="middle" fill="${fg}" font-family="Plus Jakarta Sans, sans-serif" font-weight="800" font-size="${fontSize}" letter-spacing="-0.8">${safeText}</text>
    ${sub ? `<rect x="44" y="58" width="92" height="22" rx="4" fill="${accent}"/><text x="90" y="73" text-anchor="middle" fill="#FFFFFF" font-family="DM Sans, sans-serif" font-weight="700" font-size="12" letter-spacing="1.2">${safeSub}</text>` : ''}
  </svg>`;
}

export const DEMO_CHANNELS = [
  // ================= DESPORTO =================
  {
    id: 'sport-tv-1',
    name: 'Sport TV 1',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Desporto'],
    quality: '1080p',
    isLive: true,
    featured: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'SPORT', sub: 'TV 1', fg: '#FFFFFF', accent: '#D4A017', fontSize: 25 }),
    description: 'Transmissões desportivas em direto de futebol nacional, ligas europeias e modalidades.',
    epg: {
      current: 'Liga Portuguesa · Pré-Jogo em Direto',
      currentTime: '19:30 - 20:30',
      next: 'Grande Jornada · Análise Desportiva',
      nextTime: '20:30 - 22:00',
      progress: 62
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'dazn-1',
    name: 'DAZN 1',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Desporto'],
    quality: '1080p',
    isLive: true,
    featured: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'DAZN', sub: '1 HD', fg: '#FFFFFF', accent: '#27272F', fontSize: 28 }),
    description: 'Casa das grandes competições internacionais de futebol, motores e desportos de combate.',
    epg: {
      current: 'Liga dos Campeões · Resumo Especial',
      currentTime: '19:00 - 20:45',
      next: 'Premier League · Direto',
      nextTime: '20:45 - 22:45',
      progress: 48
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'espn-br',
    name: 'ESPN',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Desporto'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'ESPN', fg: '#FF2424', fontSize: 34 }),
    description: 'Cobertura completa de futebol internacional, NBA, NFL e ténis mundial.',
    epg: {
      current: 'SportsCenter Edição Noite',
      currentTime: '19:00 - 20:00',
      next: 'NBA Ao Vivo',
      nextTime: '20:00 - 22:30',
      progress: 70
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'bein-sports',
    name: 'beIN Sports',
    countryId: 'FR',
    countryName: 'França',
    categories: ['Desporto'],
    quality: '4K',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'beIN', sub: 'SPORTS', fg: '#3B1868', accent: '#6B21A8', fontSize: 28 }),
    description: 'Canal desportivo internacional com cobertura multi-liga em ultra alta definição.',
    epg: {
      current: 'Ligue 1 · Matchday Live',
      currentTime: '19:00 - 21:00',
      next: 'Club Studio Highlights',
      nextTime: '21:00 - 22:00',
      progress: 55
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'sportv-br',
    name: 'SporTV',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Desporto'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'sporTV', fg: '#0066CC', accent: '#00A859', sub: 'BRASIL', fontSize: 26 }),
    description: 'Transmissões desportivas brasileiras com foco no Brasileirão e seleções.',
    epg: {
      current: 'Troca de Passes',
      currentTime: '18:30 - 20:00',
      next: 'Copa do Brasil · Direto',
      nextTime: '20:00 - 22:00',
      progress: 80
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'eurosport-1',
    name: 'Eurosport 1',
    countryId: 'GB',
    countryName: 'Reino Unido',
    categories: ['Desporto'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'EUROSPORT', sub: '1', fg: '#FFFFFF', accent: '#1D4ED8', fontSize: 20 }),
    description: 'Ciclismo, Grand Slams de ténis, desportos de inverno e atletismo.',
    epg: {
      current: 'Grand Tour · Etapa de Montanha',
      currentTime: '18:00 - 20:15',
      next: 'ATP Tour Highlights',
      nextTime: '20:15 - 21:30',
      progress: 40
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'supersport-za',
    name: 'SuperSport',
    countryId: 'ZA',
    countryName: 'África do Sul',
    categories: ['Desporto'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'SuperSport', sub: 'HD', fg: '#FFFFFF', accent: '#0284C7', fontSize: 21 }),
    description: 'Rugby, críquete, futebol africano e competições europeias em direto.',
    epg: {
      current: 'Rugby Championship',
      currentTime: '19:00 - 21:00',
      next: 'PSL Football Show',
      nextTime: '21:00 - 22:00',
      progress: 33
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'btv-pt',
    name: 'Canal 11',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Desporto'],
    quality: '720p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'CANAL 11', sub: 'FPF', fg: '#111827', accent: '#B91C1C', fontSize: 23 }),
    description: 'Futebol de formação, seleções portuguesas, futsal e futebol feminino.',
    epg: {
      current: 'Futebol Total',
      currentTime: '19:00 - 20:30',
      next: 'Liga 3 · Resumo',
      nextTime: '20:30 - 21:30',
      progress: 51
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'gol-es',
    name: 'Gol Play',
    countryId: 'ES',
    countryName: 'Espanha',
    categories: ['Desporto'],
    quality: '720p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'GOL', sub: 'PLAY', fg: '#FACC15', accent: '#1F2937', fontSize: 30 }),
    description: 'Programação desportiva espanhola com debates e jogos em direto.',
    epg: {
      current: 'El Golazo',
      currentTime: '19:15 - 20:45',
      next: 'LaLiga Highlights',
      nextTime: '20:45 - 21:45',
      progress: 45
    },
    isDemo: true,
    streamUrl: null
  },

  // ================= FILMES =================
  {
    id: 'axn-pt',
    name: 'AXN',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Filmes', 'Séries'],
    quality: '1080p',
    isLive: true,
    featured: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'AXN', fg: '#FFFFFF', accent: '#DC2626', sub: 'HD', fontSize: 34 }),
    description: 'Cinema de ação, thrillers policiais e séries internacionais de sucesso.',
    epg: {
      current: 'Missão Impossível: Efeito Fallout',
      currentTime: '19:10 - 21:30',
      next: 'S.W.A.T. · T6 Ep. 12',
      nextTime: '21:30 - 22:25',
      progress: 38
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'hbo-hd',
    name: 'HBO',
    countryId: 'US',
    countryName: 'Estados Unidos',
    categories: ['Filmes', 'Séries'],
    quality: '4K',
    isLive: true,
    featured: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'HBO', fg: '#FFFFFF', fontSize: 36 }),
    description: 'Grandes estreias de cinema e produções originais premiadas.',
    epg: {
      current: 'Duna: Parte Dois',
      currentTime: '19:00 - 21:45',
      next: 'The Last of Us · Especial',
      nextTime: '21:45 - 22:45',
      progress: 50
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'cine-pop',
    name: 'Cine Pop',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Filmes'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'CINE POP', fg: '#111115', accent: '#E50914', sub: 'FILMES', fontSize: 24 }),
    description: 'Clássicos modernos, comédias e grandes sucessos de bilheteira.',
    epg: {
      current: 'Sessão Estreia: O Resgate',
      currentTime: '19:00 - 21:00',
      next: 'Noite de Ação',
      nextTime: '21:00 - 23:00',
      progress: 60
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'tvcine-top',
    name: 'TVCine Top',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Filmes'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'TVCine', sub: 'TOP', fg: '#FFFFFF', accent: '#E11D48', fontSize: 26 }),
    description: 'As maiores estreias de Hollywood logo após a passagem pelas salas.',
    epg: {
      current: 'Oppenheimer',
      currentTime: '18:45 - 21:45',
      next: 'Anatomia de uma Queda',
      nextTime: '21:45 - 00:05',
      progress: 42
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'telecine-premium',
    name: 'Telecine Premium',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Filmes'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'TELECINE', sub: 'PREMIUM', fg: '#FFFFFF', accent: '#DC2626', fontSize: 22 }),
    description: 'Canal dedicado aos grandes lançamentos cinematográficos mundiais.',
    epg: {
      current: 'Top Gun: Maverick',
      currentTime: '19:20 - 21:30',
      next: 'John Wick 4',
      nextTime: '21:30 - 00:10',
      progress: 28
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'hollywood-pt',
    name: 'Canal Hollywood',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Filmes'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'HOLLYWOOD', fg: '#111827', accent: '#F59E0B', sub: 'CINEMA', fontSize: 19 }),
    description: 'Maratonas temáticas, cinema familiar e grandes clássicos.',
    epg: {
      current: 'Gladiador',
      currentTime: '18:30 - 21:05',
      next: 'Interstellar',
      nextTime: '21:05 - 23:55',
      progress: 65
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'paramount-net',
    name: 'Paramount Network',
    countryId: 'ES',
    countryName: 'Espanha',
    categories: ['Filmes', 'Séries'],
    quality: '720p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'Paramount', fg: '#0064FF', accent: '#003C99', sub: 'NETWORK', fontSize: 21 }),
    description: 'Cinema de estúdio e séries emblemáticas em emissão contínua.',
    epg: {
      current: 'Forrest Gump',
      currentTime: '18:50 - 21:10',
      next: 'Yellowstone',
      nextTime: '21:10 - 22:10',
      progress: 44
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'zee-cinema',
    name: 'Zee Cinema',
    countryId: 'IN',
    countryName: 'Índia',
    categories: ['Filmes', 'Música'],
    quality: '720p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'ZEE', sub: 'CINEMA', fg: '#FFFFFF', accent: '#7C3AED', fontSize: 28 }),
    description: 'Grandes êxitos do cinema indiano e musicais de Bollywood.',
    epg: {
      current: 'Bollywood Classics',
      currentTime: '19:00 - 21:40',
      next: 'Star Hits Musical',
      nextTime: '21:40 - 22:30',
      progress: 35
    },
    isDemo: true,
    streamUrl: null
  },

  // ================= NOVELAS =================
  {
    id: 'viva-novelas',
    name: 'Canal Viva',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Novelas', 'Variedades'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'VIVA', fg: '#6D28D9', accent: '#EC4899', sub: 'NOVELAS', fontSize: 30 }),
    description: 'Grandes clássicos da teledramaturgia lusófona e humor.',
    epg: {
      current: 'Avenida Brasil · Ep. 45',
      currentTime: '19:15 - 20:10',
      next: 'Senhora do Destino',
      nextTime: '20:10 - 21:05',
      progress: 52
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'sic-novelas',
    name: 'SIC Novelas',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Novelas'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'SIC', sub: 'NOVELAS', fg: '#111827', accent: '#DC2626', fontSize: 30 }),
    description: 'As melhores telenovelas portuguesas 24 horas por dia.',
    epg: {
      current: 'Mar Salgado · Ep. 112',
      currentTime: '19:00 - 20:00',
      next: 'Amor Maior',
      nextTime: '20:00 - 21:00',
      progress: 68
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'tvi-ficcao',
    name: 'V+ TVI',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Novelas', 'Séries', 'Variedades'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'V+', sub: 'FICÇÃO', fg: '#FFFFFF', accent: '#E11D48', fontSize: 30 }),
    description: 'Ficção nacional, novelas inesquecíveis e entretenimento.',
    epg: {
      current: 'Morangos com Açúcar',
      currentTime: '19:00 - 19:55',
      next: 'A Única Mulher',
      nextTime: '19:55 - 20:55',
      progress: 72
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'tlnovelas',
    name: 'TLNovelas',
    countryId: 'OTHER',
    countryName: 'Outros países',
    categories: ['Novelas'],
    quality: '720p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'TLN', sub: 'NOVELAS', fg: '#BE123C', accent: '#F43F5E', fontSize: 28 }),
    description: 'Telenovelas latinas de sucesso internacional dobradas e legendadas.',
    epg: {
      current: 'Rubi · Capítulo 32',
      currentTime: '19:00 - 20:00',
      next: 'A Usurpadora',
      nextTime: '20:00 - 21:00',
      progress: 40
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'zap-novelas',
    name: 'ZAP Novelas',
    countryId: 'AO',
    countryName: 'Angola',
    categories: ['Novelas'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'ZAP', sub: 'NOVELAS', fg: '#FFFFFF', accent: '#EA580C', fontSize: 30 }),
    description: 'Novelas turcas, brasileiras e angolanas em português.',
    epg: {
      current: 'Força de Mulher',
      currentTime: '19:00 - 20:00',
      next: 'Windeck',
      nextTime: '20:00 - 21:00',
      progress: 60
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'sbt-novelas',
    name: 'SBT Novelas',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Novelas'],
    quality: '720p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'SBT', sub: 'DRAMA', fg: '#1D4ED8', accent: '#16A34A', fontSize: 28 }),
    description: 'Dramas familiares e novelas clássicas em exibição contínua.',
    epg: {
      current: 'Poliana Moça',
      currentTime: '19:15 - 20:15',
      next: 'As Aventuras de Poliana',
      nextTime: '20:15 - 21:15',
      progress: 44
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'dizi-novelas',
    name: 'Kanal D Drama',
    countryId: 'OTHER',
    countryName: 'Outros países',
    categories: ['Novelas', 'Séries'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'KANAL D', sub: 'DRAMA', fg: '#0284C7', accent: '#0369A1', fontSize: 22 }),
    description: 'As séries e novelas turcas mais vistas em todo o mundo.',
    epg: {
      current: 'Amor Proibido',
      currentTime: '19:00 - 20:30',
      next: 'Fatmagül',
      nextTime: '20:30 - 21:45',
      progress: 50
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'mzansi-magic',
    name: 'Mzansi Magic',
    countryId: 'ZA',
    countryName: 'África do Sul',
    categories: ['Novelas', 'Variedades'],
    quality: '720p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'MZANSI', sub: 'MAGIC', fg: '#FACC15', accent: '#7E22CE', fontSize: 24 }),
    description: 'Dramas sul-africanos, telenovelas e programas culturais.',
    epg: {
      current: 'Gomora · T4',
      currentTime: '19:30 - 20:00',
      next: 'The Queen',
      nextTime: '20:00 - 20:30',
      progress: 50
    },
    isDemo: true,
    streamUrl: null
  },

  // ================= INFANTIL =================
  {
    id: 'panda-pt',
    name: 'Canal Panda',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Infantil'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'PANDA', fg: '#16A34A', accent: '#22C55E', sub: 'KIDS', fontSize: 26 }),
    description: 'Desenhos animados educativos e séries infantis em português.',
    epg: {
      current: 'Patrulha Pata',
      currentTime: '19:00 - 19:45',
      next: 'Masha e o Urso',
      nextTime: '19:45 - 20:15',
      progress: 65
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'cartoon-network',
    name: 'Cartoon Network',
    countryId: 'US',
    countryName: 'Estados Unidos',
    categories: ['Infantil'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'CN', fg: '#FFFFFF', accent: '#111115', shape: 'box', sub: 'CARTOON', fontSize: 28 }),
    description: 'Animação, aventura e humor para crianças e jovens.',
    epg: {
      current: 'O Incrível Mundo de Gumball',
      currentTime: '19:15 - 19:45',
      next: 'Hora de Aventuras',
      nextTime: '19:45 - 20:15',
      progress: 40
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'disney-channel',
    name: 'Disney Channel',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Infantil', 'Séries'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'Disney', sub: 'CHANNEL', fg: '#FFFFFF', accent: '#2563EB', fontSize: 26 }),
    description: 'Animações clássicas, filmes juvenis e séries familiares.',
    epg: {
      current: 'Miraculous: Ladybug',
      currentTime: '19:00 - 19:50',
      next: 'Phineas e Ferb',
      nextTime: '19:50 - 20:30',
      progress: 70
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'gloob-br',
    name: 'Gloob',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Infantil'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'gloob', fg: '#7C3AED', accent: '#F97316', sub: 'INFANTIL', fontSize: 28 }),
    description: 'Séries infantis brasileiras e aventuras animadas.',
    epg: {
      current: 'Detetives do Prédio Azul',
      currentTime: '19:00 - 19:40',
      next: 'Alvin e os Esquilos',
      nextTime: '19:40 - 20:15',
      progress: 55
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'nickelodeon',
    name: 'Nickelodeon',
    countryId: 'US',
    countryName: 'Estados Unidos',
    categories: ['Infantil'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'nick', fg: '#EA580C', accent: '#FB923C', sub: 'KIDS', fontSize: 32 }),
    description: 'SpongeBob, Tartarugas Ninja e comédias juvenis.',
    epg: {
      current: 'SpongeBob SquarePants',
      currentTime: '19:10 - 19:50',
      next: 'The Loud House',
      nextTime: '19:50 - 20:20',
      progress: 48
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'zig-zag',
    name: 'Zig Zag RTP',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Infantil'],
    quality: '720p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'ZIG ZAG', fg: '#0284C7', accent: '#FACC15', sub: 'RTP', fontSize: 24 }),
    description: 'Programação infantil pública segura e educativa em português.',
    epg: {
      current: 'Bluey',
      currentTime: '19:00 - 19:30',
      next: 'Ovelha Choné',
      nextTime: '19:30 - 20:00',
      progress: 80
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'baby-tv',
    name: 'BabyTV',
    countryId: 'GB',
    countryName: 'Reino Unido',
    categories: ['Infantil'],
    quality: '720p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'BabyTV', fg: '#0284C7', accent: '#EC4899', sub: '0-3 ANOS', fontSize: 25 }),
    description: 'Conteúdo tranquilo e colorido para a primeira infância.',
    epg: {
      current: 'Canções de Embalar',
      currentTime: '19:00 - 19:30',
      next: 'Cores e Formas',
      nextTime: '19:30 - 20:00',
      progress: 50
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'clan-es',
    name: 'Clan TVE',
    countryId: 'ES',
    countryName: 'Espanha',
    categories: ['Infantil'],
    quality: '720p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'Clan', fg: '#FFFFFF', accent: '#EC4899', sub: 'TVE', fontSize: 29 }),
    description: 'Canal infantil de Espanha com animações populares.',
    epg: {
      current: 'Pocoyó',
      currentTime: '19:00 - 19:30',
      next: 'Peppa Pig',
      nextTime: '19:30 - 20:00',
      progress: 30
    },
    isDemo: true,
    streamUrl: null
  },

  // ================= NOTÍCIAS =================
  {
    id: 'cnn-pt',
    name: 'CNN Portugal',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Notícias'],
    quality: '1080p',
    isLive: true,
    featured: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'CNN', sub: 'PORTUGAL', fg: '#FFFFFF', accent: '#CC0000', shape: 'box', fontSize: 30 }),
    description: 'A CNN Portugal oferece as principais notícias do mundo, com foco em Portugal e na Europa.',
    epg: {
      current: 'Jornal da CNN · Em Direto',
      currentTime: '19:00 - 21:00',
      next: 'Prime Time CNN',
      nextTime: '21:00 - 22:30',
      progress: 45
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'sic-noticias',
    name: 'SIC Notícias',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Notícias'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'SIC', sub: 'NOTÍCIAS', fg: '#1D4ED8', accent: '#DC2626', fontSize: 30 }),
    description: 'Informação contínua, análise económica e atualidade internacional.',
    epg: {
      current: 'Edição da Noite',
      currentTime: '19:00 - 20:30',
      next: 'Expresso da Meia-Noite',
      nextTime: '20:30 - 22:00',
      progress: 62
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'rtp-3',
    name: 'RTP 3',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Notícias'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'RTP 3', fg: '#FFFFFF', accent: '#2563EB', sub: 'INFORMAÇÃO', fontSize: 27 }),
    description: 'Canal informativo do serviço público português em emissão contínua.',
    epg: {
      current: '360º Informação',
      currentTime: '19:00 - 20:00',
      next: 'Telejornal Análise',
      nextTime: '20:00 - 21:00',
      progress: 75
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'globonews',
    name: 'GloboNews',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Notícias'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'GloboNews', fg: '#FFFFFF', accent: '#B91C1C', sub: 'AO VIVO', fontSize: 21 }),
    description: 'Cobertura jornalística 24h do Brasil e do mundo.',
    epg: {
      current: 'Em Pauta',
      currentTime: '19:00 - 21:00',
      next: 'Jornal das Dez',
      nextTime: '21:00 - 22:30',
      progress: 35
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'bbc-news',
    name: 'BBC News',
    countryId: 'GB',
    countryName: 'Reino Unido',
    categories: ['Notícias'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'BBC', sub: 'NEWS', fg: '#FFFFFF', accent: '#B80000', shape: 'box', fontSize: 28 }),
    description: 'Jornalismo global independente com correspondentes em todos os continentes.',
    epg: {
      current: 'BBC World News Today',
      currentTime: '19:00 - 20:00',
      next: 'HARDtalk',
      nextTime: '20:00 - 20:30',
      progress: 50
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'france-24',
    name: 'France 24',
    countryId: 'FR',
    countryName: 'França',
    categories: ['Notícias'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'FRANCE 24', fg: '#0284C7', accent: '#0369A1', sub: 'LIVE', fontSize: 20 }),
    description: 'Noticiário internacional a partir de Paris com foco europeu e africano.',
    epg: {
      current: 'Le Journal du Monde',
      currentTime: '19:00 - 19:30',
      next: 'Le Débat',
      nextTime: '19:30 - 20:15',
      progress: 82
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'dw-news',
    name: 'DW News',
    countryId: 'DE',
    countryName: 'Alemanha',
    categories: ['Notícias', 'Documentários'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'DW', sub: 'NEWS', fg: '#0F172A', accent: '#0284C7', fontSize: 32 }),
    description: 'Informação alemã e europeia, tecnologia, negócios e cultura.',
    epg: {
      current: 'DW News Europe',
      currentTime: '19:00 - 20:00',
      next: 'Global 3000',
      nextTime: '20:00 - 20:30',
      progress: 40
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'tvm-mz',
    name: 'TVM Notícias',
    countryId: 'MZ',
    countryName: 'Moçambique',
    categories: ['Notícias', 'Variedades'],
    quality: '720p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'TVM', sub: 'MOÇAMBIQUE', fg: '#065F46', accent: '#DC2626', fontSize: 28 }),
    description: 'Televisão pública de Moçambique com informação, cultura e desporto.',
    epg: {
      current: 'Telejornal TVM',
      currentTime: '19:30 - 20:30',
      next: 'Debate Nacional',
      nextTime: '20:30 - 21:30',
      progress: 25
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'tpa-ao',
    name: 'TPA Notícias',
    countryId: 'AO',
    countryName: 'Angola',
    categories: ['Notícias'],
    quality: '720p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'TPA', sub: 'ANGOLA', fg: '#FFFFFF', accent: '#CC092F', fontSize: 30 }),
    description: 'Televisão Pública de Angola — informação nacional e lusófona.',
    epg: {
      current: 'Telejornal TPA',
      currentTime: '19:00 - 20:00',
      next: 'Grandes Reportagens',
      nextTime: '20:00 - 21:00',
      progress: 58
    },
    isDemo: true,
    streamUrl: null
  },

  // ================= MÚSICA =================
  {
    id: 'mtv-live',
    name: 'MTV Live',
    countryId: 'US',
    countryName: 'Estados Unidos',
    categories: ['Música'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'MTV', sub: 'LIVE HD', fg: '#FFFFFF', accent: '#EC4899', fontSize: 32 }),
    description: 'Concertos ao vivo, festivais internacionais e êxitos musicais.',
    epg: {
      current: 'MTV World Stage',
      currentTime: '19:00 - 20:30',
      next: 'Top 20 Global Hits',
      nextTime: '20:30 - 22:00',
      progress: 45
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'trace-toca',
    name: 'Trace Toca',
    countryId: 'AO',
    countryName: 'Angola',
    categories: ['Música'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'TRACE', sub: 'TOCA', fg: '#FFFFFF', accent: '#E50914', fontSize: 25 }),
    description: 'Kizomba, Kuduro, Afrobeats, Semba e música lusófona contemporânea.',
    epg: {
      current: 'Hits Lusófonos',
      currentTime: '19:00 - 20:00',
      next: 'Top 10 Luanda & Maputo',
      nextTime: '20:00 - 21:00',
      progress: 70
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'trace-brazil',
    name: 'Trace Brazuca',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Música'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'TRACE', sub: 'BRAZUCA', fg: '#FFFFFF', accent: '#16A34A', fontSize: 24 }),
    description: 'Música urbana brasileira, funk, MPB, samba e hip-hop.',
    epg: {
      current: 'Playlist Brasil',
      currentTime: '18:30 - 20:00',
      next: 'Baile & Groove',
      nextTime: '20:00 - 21:30',
      progress: 64
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'mezzo-live',
    name: 'Mezzo Live',
    countryId: 'FR',
    countryName: 'França',
    categories: ['Música'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'MEZZO', sub: 'LIVE', fg: '#111115', accent: '#DC2626', fontSize: 26 }),
    description: 'Música clássica, ópera, jazz e dança das grandes salas europeias.',
    epg: {
      current: 'Filarmónica de Paris',
      currentTime: '19:00 - 20:45',
      next: 'Jazz em Montreux',
      nextTime: '20:45 - 22:00',
      progress: 35
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'mvm-pt',
    name: 'MVM TV',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Música', 'Variedades'],
    quality: '720p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'MVM', sub: 'MÚSICA', fg: '#FFFFFF', accent: '#9333EA', fontSize: 29 }),
    description: 'Videoclipes, moda, festivais portugueses e entrevistas musicais.',
    epg: {
      current: 'Som Nacional',
      currentTime: '19:00 - 20:00',
      next: 'Top Clube PT',
      nextTime: '20:00 - 21:00',
      progress: 50
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'vh1-classic',
    name: 'MTV 80s',
    countryId: 'GB',
    countryName: 'Reino Unido',
    categories: ['Música'],
    quality: '720p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'MTV 80s', fg: '#7C3AED', accent: '#F43F5E', sub: 'CLASSICS', fontSize: 24 }),
    description: 'Os maiores clássicos do pop e rock dos anos 80 sem paragens.',
    epg: {
      current: '80s Pop Anthems',
      currentTime: '19:00 - 20:30',
      next: 'Electric Legends',
      nextTime: '20:30 - 22:00',
      progress: 42
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'radiotelevisione-music',
    name: 'RTL 102.5 TV',
    countryId: 'IT',
    countryName: 'Itália',
    categories: ['Música'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'RTL', sub: '102.5 TV', fg: '#003399', accent: '#DC2626', fontSize: 28 }),
    description: 'Música italiana e internacional em direto dos estúdios de Milão.',
    epg: {
      current: 'Password Hits',
      currentTime: '19:00 - 21:00',
      next: 'Suite 102.5',
      nextTime: '21:00 - 23:00',
      progress: 30
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'deluxe-music',
    name: 'Deluxe Music',
    countryId: 'DE',
    countryName: 'Alemanha',
    categories: ['Música'],
    quality: '720p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'DELUXE', sub: 'MUSIC', fg: '#FFFFFF', accent: '#0EA5E9', fontSize: 24 }),
    description: 'Pop adulto, soul, lounge e concertos curados.',
    epg: {
      current: 'Sunset Lounge',
      currentTime: '19:00 - 20:00',
      next: 'Made in Germany',
      nextTime: '20:00 - 21:00',
      progress: 55
    },
    isDemo: true,
    streamUrl: null
  },

  // ================= SÉRIES =================
  {
    id: 'star-channel',
    name: 'STAR Channel',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Séries', 'Filmes'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'STAR', sub: 'CHANNEL', fg: '#FFFFFF', accent: '#E50914', fontSize: 28 }),
    description: 'As séries mais populares da televisão mundial em exibição contínua.',
    epg: {
      current: 'Anatomia de Grey · T20',
      currentTime: '19:15 - 20:10',
      next: '9-1-1 · Novo Episódio',
      nextTime: '20:10 - 21:05',
      progress: 48
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'star-life',
    name: 'STAR Life',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Séries', 'Variedades'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'STAR', sub: 'LIFE', fg: '#111115', accent: '#EC4899', fontSize: 28 }),
    description: 'Comédias, dramas leves e histórias inspiradoras.',
    epg: {
      current: 'This Is Us',
      currentTime: '19:00 - 20:00',
      next: 'Modern Family',
      nextTime: '20:00 - 21:00',
      progress: 65
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'warner-tv',
    name: 'Warner TV',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Séries', 'Filmes'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'WB', sub: 'WARNER TV', fg: '#FFFFFF', accent: '#1D4ED8', shape: 'circle', fontSize: 24 }),
    description: 'Comédias clássicas, séries de super-heróis e grandes produções.',
    epg: {
      current: 'Friends · Maratona',
      currentTime: '19:00 - 20:00',
      next: 'The Big Bang Theory',
      nextTime: '20:00 - 21:00',
      progress: 70
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'universal-tv',
    name: 'Universal TV',
    countryId: 'US',
    countryName: 'Estados Unidos',
    categories: ['Séries'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'UNIVERSAL', sub: 'TV', fg: '#0F172A', accent: '#0284C7', fontSize: 20 }),
    description: 'Séries policiais, médicas e dramas de investigação.',
    epg: {
      current: 'Chicago Fire',
      currentTime: '19:00 - 19:55',
      next: 'Law & Order: SVU',
      nextTime: '19:55 - 20:50',
      progress: 52
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'syfy-pt',
    name: 'Syfy',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Séries', 'Filmes'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'SYFY', fg: '#A3E635', accent: '#3F6212', fontSize: 32 }),
    description: 'Ficção científica, fantasia e universos futuristas.',
    epg: {
      current: 'The Expanse',
      currentTime: '19:00 - 20:00',
      next: 'Resident Alien',
      nextTime: '20:00 - 21:00',
      progress: 40
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'amc-series',
    name: 'AMC',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Séries', 'Filmes'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'AMC', fg: '#111115', accent: '#FACC15', shape: 'box', fontSize: 28 }),
    description: 'Dramas aclamados pela crítica e cinema independente.',
    epg: {
      current: 'Better Call Saul',
      currentTime: '19:10 - 20:15',
      next: 'The Walking Dead: Daryl Dixon',
      nextTime: '20:15 - 21:15',
      progress: 58
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'rai-4',
    name: 'Rai 4',
    countryId: 'IT',
    countryName: 'Itália',
    categories: ['Séries', 'Filmes'],
    quality: '720p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'Rai 4', fg: '#FFFFFF', accent: '#6D28D9', shape: 'box', fontSize: 26 }),
    description: 'Séries europeias, thrillers e cinema contemporâneo.',
    epg: {
      current: 'Criminal Minds',
      currentTime: '19:00 - 19:50',
      next: 'Siren',
      nextTime: '19:50 - 20:40',
      progress: 33
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'bbc-first',
    name: 'BBC First',
    countryId: 'GB',
    countryName: 'Reino Unido',
    categories: ['Séries'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'BBC', sub: 'FIRST', fg: '#FFFFFF', accent: '#0F766E', fontSize: 28 }),
    description: 'Dramas britânicos originais, mistério e época.',
    epg: {
      current: 'Sherlock',
      currentTime: '19:00 - 20:30',
      next: 'Luther',
      nextTime: '20:30 - 21:30',
      progress: 45
    },
    isDemo: true,
    streamUrl: null
  },

  // ================= DOCUMENTÁRIOS =================
  {
    id: 'nat-geo',
    name: 'National Geographic',
    countryId: 'US',
    countryName: 'Estados Unidos',
    categories: ['Documentários'],
    quality: '4K',
    isLive: true,
    featured: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'NAT GEO', fg: '#111115', accent: '#FACC15', sub: 'WILD & DOCS', fontSize: 22 }),
    description: 'Ciência, exploração espacial, natureza e história mundial.',
    epg: {
      current: 'Cosmos: Mundos Possíveis',
      currentTime: '19:00 - 20:00',
      next: 'Segredos das Civilizações',
      nextTime: '20:00 - 21:00',
      progress: 50
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'discovery-channel',
    name: 'Discovery Channel',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Documentários'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'Discovery', sub: 'CHANNEL', fg: '#FFFFFF', accent: '#0284C7', fontSize: 22 }),
    description: 'Engenharia extrema, sobrevivência, ciência e automóveis.',
    epg: {
      current: 'Como É Feito',
      currentTime: '19:00 - 19:55',
      next: 'Febre do Ouro',
      nextTime: '19:55 - 20:55',
      progress: 70
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'canal-historia',
    name: 'Canal História',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Documentários'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'H', sub: 'HISTÓRIA', fg: '#FACC15', accent: '#991B1B', fontSize: 32 }),
    description: 'Documentários históricos, arqueologia e grandes acontecimentos.',
    epg: {
      current: 'Os Grandes Impérios',
      currentTime: '19:00 - 20:00',
      next: 'Mistérios da Antiguidade',
      nextTime: '20:00 - 21:00',
      progress: 40
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'odisseia-pt',
    name: 'Odisseia',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Documentários'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'ODISSEIA', fg: '#0F766E', accent: '#14B8A6', sub: 'PLANETA', fontSize: 23 }),
    description: 'Natureza, viagens, sustentabilidade e sociedade contemporânea.',
    epg: {
      current: 'Rios Selvagens da Europa',
      currentTime: '19:00 - 20:00',
      next: 'Cidades do Futuro',
      nextTime: '20:00 - 21:00',
      progress: 65
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'bbc-earth',
    name: 'BBC Earth',
    countryId: 'GB',
    countryName: 'Reino Unido',
    categories: ['Documentários'],
    quality: '4K',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'BBC', sub: 'EARTH', fg: '#FFFFFF', accent: '#15803D', shape: 'box', fontSize: 26 }),
    description: 'Vida selvagem e o planeta Terra em cinematografia de referência.',
    epg: {
      current: 'Planeta Azul II',
      currentTime: '19:00 - 20:00',
      next: 'Planeta Gelado',
      nextTime: '20:00 - 21:00',
      progress: 35
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'arte-tv',
    name: 'ARTE',
    countryId: 'FR',
    countryName: 'França',
    categories: ['Documentários', 'Variedades'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'arte', fg: '#EA580C', accent: '#F97316', sub: 'CULTURA', fontSize: 32 }),
    description: 'Canal cultural franco-alemão de referência em documentários e arte.',
    epg: {
      current: 'Geopolítica & Europa',
      currentTime: '19:00 - 19:50',
      next: 'Arquitetura Viva',
      nextTime: '19:50 - 20:45',
      progress: 60
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'nat-geo-wild',
    name: 'Nat Geo Wild',
    countryId: 'US',
    countryName: 'Estados Unidos',
    categories: ['Documentários'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'WILD', sub: 'NAT GEO', fg: '#FFFFFF', accent: '#CA8A04', fontSize: 28 }),
    description: 'Documentários dedicados exclusivamente ao reino animal.',
    epg: {
      current: 'Reino dos Felinos',
      currentTime: '19:15 - 20:15',
      next: 'Oceanos Profundos',
      nextTime: '20:15 - 21:15',
      progress: 42
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'curiosity-stream',
    name: 'Curiosity Channel',
    countryId: 'DE',
    countryName: 'Alemanha',
    categories: ['Documentários'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'CURIOSITY', sub: 'DOCS', fg: '#FFFFFF', accent: '#0EA5E9', fontSize: 20 }),
    description: 'Ciência, tecnologia, universo e inovação.',
    epg: {
      current: 'Missão Marte 2030',
      currentTime: '19:00 - 20:00',
      next: 'Inteligência & Cérebro',
      nextTime: '20:00 - 21:00',
      progress: 55
    },
    isDemo: true,
    streamUrl: null
  },

  // ================= GENERALISTAS & VARIEDADES =================
  {
    id: 'rtp-1',
    name: 'RTP 1',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Variedades', 'Notícias', 'Desporto'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'RTP 1', fg: '#FFFFFF', accent: '#0055A4', shape: 'box', fontSize: 28 }),
    description: 'Canal generalista público de Portugal com informação, cultura e entretenimento.',
    epg: {
      current: 'Telejornal RTP1',
      currentTime: '19:59 - 21:00',
      next: 'Joker · Concurso',
      nextTime: '21:00 - 22:00',
      progress: 50
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'tvi-pt',
    name: 'TVI',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Variedades', 'Novelas', 'Notícias'],
    quality: '1080p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'tvi', fg: '#FFFFFF', accent: '#0EA5E9', fontSize: 36 }),
    description: 'Informação, novelas portuguesas e grandes programas de entretenimento.',
    epg: {
      current: 'Jornal Nacional',
      currentTime: '20:00 - 21:15',
      next: 'Festa é Festa',
      nextTime: '21:15 - 22:15',
      progress: 35
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'sic-pt',
    name: 'SIC',
    countryId: 'PT',
    countryName: 'Portugal',
    categories: ['Variedades', 'Novelas', 'Notícias'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'SIC', fg: '#E50914', accent: '#F59E0B', sub: 'PORTUGAL', fontSize: 32 }),
    description: 'Televisão generalista portuguesa com novelas, humor e informação.',
    epg: {
      current: 'Jornal da Noite',
      currentTime: '19:58 - 21:20',
      next: 'A Promessa',
      nextTime: '21:20 - 22:20',
      progress: 40
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'globo-br',
    name: 'TV Globo',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Variedades', 'Novelas', 'Desporto'],
    quality: '1080p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'GLOBO', fg: '#111827', accent: '#2563EB', sub: 'BRASIL', fontSize: 25 }),
    description: 'Novelas, jornalismo, desporto e entretenimento do Brasil.',
    epg: {
      current: 'Jornal Nacional',
      currentTime: '20:30 - 21:20',
      next: 'Novela das Nove',
      nextTime: '21:20 - 22:30',
      progress: 65
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'record-tv',
    name: 'Record TV',
    countryId: 'BR',
    countryName: 'Brasil',
    categories: ['Variedades', 'Notícias'],
    quality: '720p',
    isLive: true,
    logoTone: 'dark',
    logoSvg: makeLogoSvg({ text: 'RECORD', sub: 'TV', fg: '#FFFFFF', accent: '#0284C7', fontSize: 24 }),
    description: 'Entretenimento, jornalismo e realities brasileiros.',
    epg: {
      current: 'Jornal da Record',
      currentTime: '19:55 - 21:00',
      next: 'Série Especial',
      nextTime: '21:00 - 22:00',
      progress: 50
    },
    isDemo: true,
    streamUrl: null
  },
  {
    id: 'stv-mz',
    name: 'STV Moçambique',
    countryId: 'MZ',
    countryName: 'Moçambique',
    categories: ['Variedades', 'Notícias', 'Música'],
    quality: '720p',
    isLive: true,
    logoTone: 'light',
    logoSvg: makeLogoSvg({ text: 'STV', sub: 'MOÇAMBIQUE', fg: '#DC2626', accent: '#111827', fontSize: 30 }),
    description: 'Informação, música moçambicana e debates em direto.',
    epg: {
      current: 'Jornal da Noite STV',
      currentTime: '19:30 - 20:30',
      next: 'Noite Cultural',
      nextTime: '20:30 - 21:30',
      progress: 50
    },
    isDemo: true,
    streamUrl: null
  }
];
