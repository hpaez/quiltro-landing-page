import type { Catalog } from '../types/i18n.types';

export const es419: Catalog = {
  meta: {
    homeTitle: 'Quiltro, el bot de Discord',
    notFoundTitle: 'Página no encontrada',
  },
  nav: {
    skipToContent: 'Saltar al contenido',
    mainNavigation: 'Principal',
    features: 'Funciones',
    commands: 'Comandos',
    faq: 'Preguntas',
    language: 'Idioma',
    darkTheme: 'Tema oscuro',
    addToServer: 'Agregar a Discord',
    addToApps: 'Agregar a mis apps',
    legalNavigation: 'Documentos legales',
    terms: 'Términos de servicio',
    privacy: 'Política de privacidad',
    footerNote: 'Quiltro es un bot de Discord hecho en Chile.',
  },
  home: {
    headline: 'Un quiltro para tu servidor de Discord.',
    lede: 'Pone música en tu canal de voz, revisa tus partidas de Valorant y CS2, y te dice cuánto está la UF o dónde está la bencina más barata. {count} comandos, que responden en español o en inglés, como elija tu servidor.',
    heroNote:
      'Gratis y sin permisos de administrador. Con «Agregar a mis apps» lo usas en cualquier chat, aunque el servidor no lo tenga.',
    featuresTitle: 'De todo un poco, como todo buen quiltro.',
    faqTitle: 'Preguntas frecuentes',
    closing: 'Llévalo a tu servidor en un minuto.',
    usedCommand: 'usó',
    repliesNote: 'Respuestas reales del bot, con datos de ejemplo.',
  },
  features: {
    music: {
      title: 'Música',
      text: 'YouTube, Spotify y SoundCloud en tu canal de voz, con cola, filtros, letras, playlists guardadas, rol de DJ, votación para saltar y SponsorBlock.',
    },
    games: {
      title: 'Juegos',
      text: 'Tu rango en Valorant, tu nivel de FACEIT o Premier en CS2, personajes de World of Warcraft, estadísticas de Battlefield, Black Desert SA y la guerra galáctica de Helldivers 2.',
    },
    chile: {
      title: 'Chile',
      text: 'UF, dólar y UTM con conversor, bencina más barata por comuna, sismos del CSN, seguimiento de envíos, saldo de la bip! y el contador de la Teletón.',
    },
  },
  faq: {
    cost: {
      question: '¿Cuesta algo?',
      answer: 'No. Quiltro es gratis y no tiene funciones pagadas.',
    },
    language: {
      question: '¿En qué idioma responde?',
      answer:
        'En inglés, español de España o español latino. Quien administra el servidor lo elige con /config language; en mensajes directos usa el idioma de tu Discord. Los nombres de los comandos son iguales en todos los idiomas y sus descripciones salen en el idioma de tu Discord.',
    },
    messages: {
      question: '¿Lee los mensajes del servidor?',
      answer:
        'No. Solo recibe los comandos que usas; no pide a Discord el contenido de los mensajes ni la lista de miembros.',
    },
    permissions: {
      question: '¿Qué permisos necesita?',
      answer:
        'Ver canales, enviar mensajes con enlaces (también en hilos) y conectarse y hablar en canales de voz para la música. No pide permisos de administrador.',
    },
    data: {
      question: '¿Qué pasa con los datos si lo saco del servidor?',
      answer:
        'Se borran los ajustes, el historial de canciones y los anuncios de ese servidor. Las playlists son de cada persona y se quedan.',
    },
    outsideChile: {
      question: '¿Sirve fuera de Chile?',
      answer:
        'Sí. Los comandos de datos chilenos (UF, bencina, sismos, bip!) son para Chile; la música, los juegos y las herramientas sirven en cualquier parte.',
    },
  },
  categories: {
    music: 'Música',
    games: 'Juegos',
    deals: 'Ofertas y entretenimiento',
    chile: 'Chile',
    utilities: 'Herramientas',
  },
  commands: {
    title: 'Los {count} comandos',
    intro: 'Lo que va entre <> es obligatorio y lo que va entre [], opcional.',
    search: 'Buscar un comando',
    jumpLabel: 'Categorías',
    commandCount: { one: '{count} comando', other: '{count} comandos' },
    argumentCount: { one: '{count} argumento', other: '{count} argumentos' },
    required: 'obligatorio',
    optional: 'opcional',
    values: 'Valores',
    resultCount: { one: '{count} resultado', other: '{count} resultados' },
    noResults:
      'Ningún comando coincide con «{query}». Prueba con el nombre en inglés o con otra palabra.',
  },
  notFound: {
    title: 'Esta página no existe.',
    text: 'Revisa la dirección o vuelve al inicio para ver todos los comandos.',
    home: 'Ir al inicio',
  },
  legal: {
    lastUpdated: 'Última actualización',
    servicesCaption: 'Servicios externos que consulta Quiltro',
    service: 'Servicio',
    commands: 'Comandos',
    receives: 'Qué recibe',
    services: {
      youtube: {
        name: 'YouTube',
        receives:
          'La búsqueda o el enlace de la canción, a través del servidor de música del bot.',
      },
      soundcloud: {
        name: 'SoundCloud',
        receives:
          'La búsqueda o el enlace de la canción, a través del servidor de música del bot.',
      },
      spotify: {
        name: 'Spotify',
        receives:
          'El enlace de una canción o playlist de Spotify, para leer sus títulos (el audio se busca en YouTube o SoundCloud).',
      },
      sponsorBlock: {
        name: 'SponsorBlock',
        receives:
          'El identificador del video, solo si los administradores del servidor lo activaron.',
      },
      lrclib: {
        name: 'LRCLIB',
        receives: 'El título y el artista de la canción, para buscar la letra.',
      },
      henrikDev: {
        name: 'HenrikDev Systems',
        receives: 'El Riot ID que buscas.',
      },
      leetify: {
        name: 'Leetify',
        receives: 'El jugador que buscas.',
      },
      faceit: {
        name: 'FACEIT',
        receives: 'El jugador que buscas.',
      },
      steam: {
        name: 'Steam',
        receives:
          'El juego o el perfil que buscas, o nada (solo se piden imágenes y precios públicos).',
      },
      blizzard: {
        name: 'Battle.net y Raider.IO',
        receives: 'El personaje, el reino y la región que buscas.',
      },
      gametools: {
        name: 'gametools.network',
        receives: 'El jugador, servidor o pelotón que buscas.',
      },
      blackDesert: {
        name: 'Black Desert Online SA',
        receives: 'La familia, personaje o gremio que buscas.',
      },
      helldivers: {
        name: 'helldivers2.dev',
        receives: 'Nada tuyo: solo el estado de la guerra.',
      },
      cheapShark: {
        name: 'CheapShark y Epic Games',
        receives: 'El precio máximo que eliges, o nada.',
      },
      justWatch: {
        name: 'JustWatch',
        receives: 'La película o serie que buscas.',
      },
      soloTodo: {
        name: 'SoloTodo',
        receives: 'El producto que buscas.',
      },
      mindicador: {
        name: 'mindicador.cl',
        receives: 'Nada tuyo: solo los indicadores del día.',
      },
      bencinaEnLinea: {
        name: 'Bencina en Línea (CNE)',
        receives: 'La comuna que eliges.',
      },
      earthquakes: {
        name: 'Centro Sismológico Nacional y USGS',
        receives: 'Nada tuyo: solo los últimos sismos.',
      },
      nominatim: {
        name: 'OpenStreetMap (Nominatim)',
        receives: 'Las coordenadas de cada sismo, para nombrar el lugar.',
      },
      blueExpress: {
        name: 'Blue Express',
        receives: 'El código de seguimiento que escribes.',
      },
      bip: {
        name: 'Red Movilidad (portal de la tarjeta bip!)',
        receives:
          'El número de la tarjeta bip! que escribes. Ver la sección sobre tarjetas.',
      },
      teleton: {
        name: 'Teletón',
        receives: 'Nada tuyo: solo el cómputo.',
      },
      openMeteo: {
        name: 'Open-Meteo',
        receives: 'La ciudad o comuna que eliges.',
      },
      statusPages: {
        name: 'Páginas de estado de servicios',
        receives:
          'Nada tuyo: se consulta la página de estado del servicio que eliges.',
      },
      domain: {
        name: 'RDAP, DNS y el servidor del dominio',
        receives: 'El dominio que buscas (registro, DNS y certificado TLS).',
      },
      yahoo: {
        name: 'Yahoo Finance',
        receives: 'El instrumento o la moneda que buscas.',
      },
      coinMarketCap: {
        name: 'CoinMarketCap',
        receives: 'La criptomoneda que buscas.',
      },
      binlist: {
        name: 'binlist y FreeBinChecker',
        receives: 'Solo los primeros dígitos de la tarjeta (BIN) que escribes.',
      },
      giphy: {
        name: 'Giphy',
        receives:
          'Nada tuyo: una palabra fija según la respuesta o el error (por ejemplo, «oops»).',
      },
    },
  },
  og: {
    tagline:
      'Música, juegos y datos de Chile para tu servidor de Discord. {count} comandos, en español e inglés.',
  },
};
