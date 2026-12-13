import type {
  ExternalService,
  LegalInfo,
  LegalPaths,
} from '../lib/types/legal.types';

export const legalInfo: LegalInfo = {
  operator: 'Hugo Páez',
  contactEmail: 'contact@quiltro.app',
  lastUpdated: '2026-11-20',
  localCommands: ['poll', 'ping', 'config'],
};

export const legalPaths: LegalPaths = {
  terms: '/terms-of-service',
  privacy: '/privacy-policy',
};

export const externalServices: ExternalService[] = [
  {
    id: 'youtube',
    url: 'https://www.youtube.com',
    commands: ['music', 'playlist'],
  },
  {
    id: 'soundcloud',
    url: 'https://soundcloud.com',
    commands: ['music', 'playlist'],
  },
  {
    id: 'spotify',
    url: 'https://open.spotify.com',
    commands: ['music', 'playlist'],
  },
  {
    id: 'sponsorBlock',
    url: 'https://sponsor.ajay.app',
    commands: ['music'],
  },
  {
    id: 'lrclib',
    url: 'https://lrclib.net',
    commands: ['music'],
  },
  {
    id: 'henrikDev',
    url: 'https://docs.henrikdev.xyz',
    commands: ['valorant'],
  },
  {
    id: 'leetify',
    url: 'https://leetify.com',
    commands: ['cs2'],
  },
  {
    id: 'faceit',
    url: 'https://www.faceit.com',
    commands: ['cs2'],
  },
  {
    id: 'steam',
    url: 'https://store.steampowered.com',
    commands: [
      'cs2',
      'steam',
      'deals',
      'freegames',
      'battlefield',
      'blackdesert',
      'helldivers',
    ],
  },
  {
    id: 'blizzard',
    url: 'https://worldofwarcraft.blizzard.com',
    commands: ['wow'],
  },
  {
    id: 'gametools',
    url: 'https://gametools.network',
    commands: ['battlefield'],
  },
  {
    id: 'blackDesert',
    url: 'https://www.sa.playblackdesert.com',
    commands: ['blackdesert'],
  },
  {
    id: 'helldivers',
    url: 'https://api.helldivers2.dev',
    commands: ['helldivers'],
  },
  {
    id: 'cheapShark',
    url: 'https://www.cheapshark.com',
    commands: ['deals', 'freegames'],
  },
  {
    id: 'justWatch',
    url: 'https://www.justwatch.com',
    commands: ['justwatch'],
  },
  {
    id: 'soloTodo',
    url: 'https://www.solotodo.cl',
    commands: ['solotodo'],
  },
  {
    id: 'mindicador',
    url: 'https://mindicador.cl',
    commands: ['rates'],
  },
  {
    id: 'bencinaEnLinea',
    url: 'https://www.bencinaenlinea.cl',
    commands: ['fuel'],
  },
  {
    id: 'earthquakes',
    url: 'https://www.sismologia.cl',
    commands: ['earthquake'],
  },
  {
    id: 'nominatim',
    url: 'https://nominatim.openstreetmap.org',
    commands: ['earthquake'],
  },
  {
    id: 'blueExpress',
    url: 'https://www.blue.cl',
    commands: ['tracking'],
  },
  {
    id: 'bip',
    url: 'https://www.red.cl',
    commands: ['bip'],
  },
  {
    id: 'teleton',
    url: 'https://www.teleton.cl',
    commands: ['teleton'],
  },
  {
    id: 'openMeteo',
    url: 'https://open-meteo.com',
    commands: ['weather', 'airquality'],
  },
  {
    id: 'statusPages',
    url: 'https://www.githubstatus.com',
    commands: ['status'],
  },
  {
    id: 'domain',
    url: 'https://rdap.org',
    commands: ['domain'],
  },
  {
    id: 'yahoo',
    url: 'https://finance.yahoo.com',
    commands: ['stock', 'crypto'],
  },
  {
    id: 'coinMarketCap',
    url: 'https://coinmarketcap.com',
    commands: ['crypto'],
  },
  {
    id: 'binlist',
    url: 'https://binlist.net',
    commands: ['card'],
  },
  {
    id: 'giphy',
    url: 'https://giphy.com',
    commands: ['ping', 'weather'],
  },
];
