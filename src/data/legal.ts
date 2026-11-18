import type { ExternalService, LegalInfo } from '../lib/types/legal.types';

export const legalInfo: LegalInfo = {
  operator: 'Hugo Páez',
  contactEmail: 'contacto@hpaez.dev',
  lastUpdated: '2026-11-18',
  localCommands: ['poll', 'ping'],
};

export const externalServices: ExternalService[] = [
  {
    name: 'YouTube',
    url: 'https://www.youtube.com',
    commands: ['music', 'playlist'],
    receives: {
      es: 'La búsqueda o el enlace de la canción, a través del servidor de música del bot.',
      en: 'The search or the link of the song, through the music server of the bot.',
    },
  },
  {
    name: 'SoundCloud',
    url: 'https://soundcloud.com',
    commands: ['music', 'playlist'],
    receives: {
      es: 'La búsqueda o el enlace de la canción, a través del servidor de música del bot.',
      en: 'The search or the link of the song, through the music server of the bot.',
    },
  },
  {
    name: 'Spotify',
    url: 'https://open.spotify.com',
    commands: ['music', 'playlist'],
    receives: {
      es: 'El enlace de una canción o playlist de Spotify, para leer sus títulos (el audio se busca en YouTube o SoundCloud).',
      en: 'The link of a Spotify song or playlist, to read its titles (the audio is looked up on YouTube or SoundCloud).',
    },
  },
  {
    name: 'SponsorBlock',
    url: 'https://sponsor.ajay.app',
    commands: ['music'],
    receives: {
      es: 'El identificador del video, solo si los administradores del servidor lo activaron.',
      en: 'The ID of the video, only when the server administrators turned it on.',
    },
  },
  {
    name: 'LRCLIB',
    url: 'https://lrclib.net',
    commands: ['music'],
    receives: {
      es: 'El título y el artista de la canción, para buscar la letra.',
      en: 'The title and artist of the song, to look up the lyrics.',
    },
  },
  {
    name: 'Google Gemini',
    url: 'https://ai.google.dev',
    commands: ['ask'],
    receives: {
      es: 'El texto de tu pregunta. Ver la sección sobre /ask.',
      en: 'The text of your question. See the section about /ask.',
    },
  },
  {
    name: 'HenrikDev Systems',
    url: 'https://docs.henrikdev.xyz',
    commands: ['valorant'],
    receives: {
      es: 'El Riot ID que buscas.',
      en: 'The Riot ID you look up.',
    },
  },
  {
    name: 'Leetify',
    url: 'https://leetify.com',
    commands: ['cs2'],
    receives: { es: 'El jugador que buscas.', en: 'The player you look up.' },
  },
  {
    name: 'FACEIT',
    url: 'https://www.faceit.com',
    commands: ['cs2'],
    receives: { es: 'El jugador que buscas.', en: 'The player you look up.' },
  },
  {
    name: 'Steam',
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
    receives: {
      es: 'El juego o el perfil que buscas, o nada (solo se piden imágenes y precios públicos).',
      en: 'The game or profile you look up, or nothing (only public images and prices are fetched).',
    },
  },
  {
    name: 'Battle.net y Raider.IO',
    url: 'https://worldofwarcraft.blizzard.com',
    commands: ['wow'],
    receives: {
      es: 'El personaje, el reino y la región que buscas.',
      en: 'The character, realm and region you look up.',
    },
  },
  {
    name: 'gametools.network',
    url: 'https://gametools.network',
    commands: ['battlefield'],
    receives: {
      es: 'El jugador, servidor o pelotón que buscas.',
      en: 'The player, server or platoon you look up.',
    },
  },
  {
    name: 'Black Desert Online SA',
    url: 'https://www.sa.playblackdesert.com',
    commands: ['blackdesert'],
    receives: {
      es: 'La familia, personaje o gremio que buscas.',
      en: 'The family, character or guild you look up.',
    },
  },
  {
    name: 'helldivers2.dev',
    url: 'https://api.helldivers2.dev',
    commands: ['helldivers'],
    receives: {
      es: 'Nada tuyo: solo el estado de la guerra.',
      en: 'Nothing of yours: only the state of the war.',
    },
  },
  {
    name: 'CheapShark y Epic Games',
    url: 'https://www.cheapshark.com',
    commands: ['deals', 'freegames'],
    receives: {
      es: 'El precio máximo que eliges, o nada.',
      en: 'The maximum price you pick, or nothing.',
    },
  },
  {
    name: 'JustWatch',
    url: 'https://www.justwatch.com',
    commands: ['justwatch'],
    receives: {
      es: 'La película o serie que buscas.',
      en: 'The movie or series you look up.',
    },
  },
  {
    name: 'SoloTodo',
    url: 'https://www.solotodo.cl',
    commands: ['solotodo'],
    receives: { es: 'El producto que buscas.', en: 'The product you look up.' },
  },
  {
    name: 'mindicador.cl',
    url: 'https://mindicador.cl',
    commands: ['rates'],
    receives: {
      es: 'Nada tuyo: solo los indicadores del día.',
      en: 'Nothing of yours: only the indicators of the day.',
    },
  },
  {
    name: 'Bencina en Línea (CNE)',
    url: 'https://www.bencinaenlinea.cl',
    commands: ['fuel'],
    receives: { es: 'La comuna que eliges.', en: 'The commune you pick.' },
  },
  {
    name: 'Centro Sismológico Nacional y USGS',
    url: 'https://www.sismologia.cl',
    commands: ['earthquake'],
    receives: {
      es: 'Nada tuyo: solo los últimos sismos.',
      en: 'Nothing of yours: only the latest earthquakes.',
    },
  },
  {
    name: 'OpenStreetMap (Nominatim)',
    url: 'https://nominatim.openstreetmap.org',
    commands: ['earthquake'],
    receives: {
      es: 'Las coordenadas de cada sismo, para nombrar el lugar.',
      en: 'The coordinates of each earthquake, to name the place.',
    },
  },
  {
    name: 'Blue Express',
    url: 'https://www.blue.cl',
    commands: ['tracking'],
    receives: {
      es: 'El código de seguimiento que escribes.',
      en: 'The tracking code you type.',
    },
  },
  {
    name: 'Red Movilidad (portal de la tarjeta bip!)',
    url: 'https://www.red.cl',
    commands: ['bip'],
    receives: {
      es: 'El número de la tarjeta bip! que escribes. Ver la sección sobre tarjetas.',
      en: 'The number of the bip! card you type. See the section about cards.',
    },
  },
  {
    name: 'Teletón',
    url: 'https://www.teleton.cl',
    commands: ['teleton'],
    receives: {
      es: 'Nada tuyo: solo el cómputo.',
      en: 'Nothing of yours: only the running total.',
    },
  },
  {
    name: 'Open-Meteo',
    url: 'https://open-meteo.com',
    commands: ['weather', 'airquality'],
    receives: {
      es: 'La ciudad o comuna que eliges.',
      en: 'The city or commune you pick.',
    },
  },
  {
    name: 'Páginas de estado de servicios',
    url: 'https://www.githubstatus.com',
    commands: ['status'],
    receives: {
      es: 'Nada tuyo: se consulta la página de estado del servicio que eliges.',
      en: 'Nothing of yours: the status page of the service you pick is fetched.',
    },
  },
  {
    name: 'RDAP, DNS y el servidor del dominio',
    url: 'https://rdap.org',
    commands: ['domain'],
    receives: {
      es: 'El dominio que buscas (registro, DNS y certificado TLS).',
      en: 'The domain you look up (registry, DNS and TLS certificate).',
    },
  },
  {
    name: 'Yahoo Finance',
    url: 'https://finance.yahoo.com',
    commands: ['stock', 'crypto'],
    receives: {
      es: 'El instrumento o la moneda que buscas.',
      en: 'The ticker or coin you look up.',
    },
  },
  {
    name: 'CoinMarketCap',
    url: 'https://coinmarketcap.com',
    commands: ['crypto'],
    receives: {
      es: 'La criptomoneda que buscas.',
      en: 'The cryptocurrency you look up.',
    },
  },
  {
    name: 'binlist y FreeBinChecker',
    url: 'https://binlist.net',
    commands: ['card'],
    receives: {
      es: 'Solo los primeros dígitos de la tarjeta (BIN) que escribes.',
      en: 'Only the first digits of the card (BIN) you type.',
    },
  },
  {
    name: 'Giphy',
    url: 'https://giphy.com',
    commands: ['ping', 'weather'],
    receives: {
      es: 'Nada tuyo: una palabra fija según la respuesta o el error (por ejemplo, «oops»).',
      en: 'Nothing of yours: a fixed word that depends on the reply or the error (for example, “oops”).',
    },
  },
];
