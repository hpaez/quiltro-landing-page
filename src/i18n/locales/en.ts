export const en = {
  meta: {
    homeTitle: 'Quiltro, the Discord bot',
    notFoundTitle: 'Page not found',
  },
  nav: {
    skipToContent: 'Skip to content',
    mainNavigation: 'Main',
    features: 'Features',
    commands: 'Commands',
    faq: 'FAQ',
    language: 'Language',
    darkTheme: 'Dark theme',
    addToServer: 'Add to Discord',
    addToApps: 'Add to my apps',
    legalNavigation: 'Legal documents',
    terms: 'Terms of Service',
    privacy: 'Privacy Policy',
    footerNote: 'Quiltro is a Discord bot made in Chile.',
  },
  home: {
    headline: 'A trusty mutt for your Discord server.',
    lede: 'It plays music in your voice channel, looks up your Valorant and CS2 stats, and tells you the Chilean UF or where fuel is cheapest. {count} commands, answering in English or Spanish, whichever your server picks.',
    heroNote:
      'Free, and no administrator permissions. With “Add to my apps” you can use it in any chat, even where the server does not have it.',
    featuresTitle: 'A bit of everything, like any good mutt.',
    faqTitle: 'Frequent questions',
    closing: 'Bring it to your server in a minute.',
    usedCommand: 'used',
    repliesNote: 'Real replies of the bot, with sample data.',
  },
  features: {
    music: {
      title: 'Music',
      text: 'YouTube, Spotify and SoundCloud in your voice channel, with a queue, filters, lyrics, saved playlists, a DJ role, vote skip and SponsorBlock.',
    },
    games: {
      title: 'Games',
      text: 'Your Valorant rank, your FACEIT level or Premier rating in CS2, World of Warcraft characters, Battlefield stats, Black Desert SA and the Helldivers 2 galactic war.',
    },
    chile: {
      title: 'Chile',
      text: 'UF, dollar and UTM with a converter, the cheapest fuel in each commune, earthquakes from the CSN, shipment tracking, bip! card balance and the Teletón counter.',
    },
  },
  faq: {
    cost: {
      question: 'Does it cost anything?',
      answer: 'No. Quiltro is free and has no paid features.',
    },
    language: {
      question: 'What language does it answer in?',
      answer:
        'English, Spanish of Spain or Latin American Spanish. Whoever manages the server picks it with /config language; in direct messages it uses the language of your Discord. Command names are the same in every language, and their descriptions show in the language of your Discord.',
    },
    messages: {
      question: 'Does it read the messages of the server?',
      answer:
        'No. It only receives the commands you use; it does not ask Discord for the content of messages or the member list.',
    },
    permissions: {
      question: 'What permissions does it need?',
      answer:
        'View channels, send messages with links (in threads too), and connect and speak in voice channels for music. It does not ask for administrator permissions.',
    },
    data: {
      question: 'What happens to the data if I remove it from the server?',
      answer:
        "That server's settings, song history and announcements are deleted. Playlists belong to each person and stay.",
    },
    outsideChile: {
      question: 'Does it work outside Chile?',
      answer:
        'Yes. The commands with Chilean data (UF, fuel, earthquakes, bip!) are for Chile; music, games and tools work anywhere.',
    },
  },
  categories: {
    music: 'Music',
    games: 'Games',
    deals: 'Deals and entertainment',
    chile: 'Chile',
    utilities: 'Tools',
  },
  commands: {
    title: 'All {count} commands',
    intro:
      'What goes between <> is required and what goes between [] is optional.',
    search: 'Find a command',
    jumpLabel: 'Categories',
    commandCount: { one: '{count} command', other: '{count} commands' },
    argumentCount: { one: '{count} argument', other: '{count} arguments' },
    required: 'required',
    optional: 'optional',
    values: 'Values',
    resultCount: { one: '{count} result', other: '{count} results' },
    noResults: 'No command matches “{query}”. Try another word.',
  },
  notFound: {
    title: 'This page does not exist.',
    text: 'Check the address or go back home to see every command.',
    home: 'Go home',
  },
  legal: {
    lastUpdated: 'Last updated',
    servicesCaption: 'External services Quiltro calls',
    service: 'Service',
    commands: 'Commands',
    receives: 'What it receives',
    services: {
      youtube: {
        name: 'YouTube',
        receives:
          'The search or the link of the song, through the music server of the bot.',
      },
      soundcloud: {
        name: 'SoundCloud',
        receives:
          'The search or the link of the song, through the music server of the bot.',
      },
      spotify: {
        name: 'Spotify',
        receives:
          'The link of a Spotify song or playlist, to read its titles (the audio is looked up on YouTube or SoundCloud).',
      },
      sponsorBlock: {
        name: 'SponsorBlock',
        receives:
          'The ID of the video, only when the server administrators turned it on.',
      },
      lrclib: {
        name: 'LRCLIB',
        receives: 'The title and artist of the song, to look up the lyrics.',
      },
      henrikDev: {
        name: 'HenrikDev Systems',
        receives: 'The Riot ID you look up.',
      },
      leetify: {
        name: 'Leetify',
        receives: 'The player you look up.',
      },
      faceit: {
        name: 'FACEIT',
        receives: 'The player you look up.',
      },
      steam: {
        name: 'Steam',
        receives:
          'The game or profile you look up, or nothing (only public images and prices are fetched).',
      },
      blizzard: {
        name: 'Battle.net and Raider.IO',
        receives: 'The character, realm and region you look up.',
      },
      gametools: {
        name: 'gametools.network',
        receives: 'The player, server or platoon you look up.',
      },
      blackDesert: {
        name: 'Black Desert Online SA',
        receives: 'The family, character or guild you look up.',
      },
      helldivers: {
        name: 'helldivers2.dev',
        receives: 'Nothing of yours: only the state of the war.',
      },
      cheapShark: {
        name: 'CheapShark and Epic Games',
        receives: 'The maximum price you pick, or nothing.',
      },
      justWatch: {
        name: 'JustWatch',
        receives: 'The movie or series you look up.',
      },
      soloTodo: {
        name: 'SoloTodo',
        receives: 'The product you look up.',
      },
      mindicador: {
        name: 'mindicador.cl',
        receives: 'Nothing of yours: only the indicators of the day.',
      },
      bencinaEnLinea: {
        name: 'Bencina en Línea (CNE)',
        receives: 'The commune you pick.',
      },
      earthquakes: {
        name: 'Centro Sismológico Nacional and USGS',
        receives: 'Nothing of yours: only the latest earthquakes.',
      },
      nominatim: {
        name: 'OpenStreetMap (Nominatim)',
        receives: 'The coordinates of each earthquake, to name the place.',
      },
      blueExpress: {
        name: 'Blue Express',
        receives: 'The tracking code you type.',
      },
      bip: {
        name: 'Red Movilidad (bip! card portal)',
        receives:
          'The number of the bip! card you type. See the section about cards.',
      },
      teleton: {
        name: 'Teletón',
        receives: 'Nothing of yours: only the running total.',
      },
      openMeteo: {
        name: 'Open-Meteo',
        receives: 'The city or commune you pick.',
      },
      statusPages: {
        name: 'Service status pages',
        receives:
          'Nothing of yours: the status page of the service you pick is fetched.',
      },
      domain: {
        name: 'RDAP, DNS and the domain server',
        receives: 'The domain you look up (registry, DNS and TLS certificate).',
      },
      yahoo: {
        name: 'Yahoo Finance',
        receives: 'The ticker or coin you look up.',
      },
      coinMarketCap: {
        name: 'CoinMarketCap',
        receives: 'The cryptocurrency you look up.',
      },
      binlist: {
        name: 'binlist and FreeBinChecker',
        receives: 'Only the first digits of the card (BIN) you type.',
      },
      giphy: {
        name: 'Giphy',
        receives:
          'Nothing of yours: a fixed word that depends on the reply or the error (for example, “oops”).',
      },
    },
  },
  og: {
    tagline:
      'Music, games and Chilean data for your Discord server. {count} commands, in English and Spanish.',
  },
};
