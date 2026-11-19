import type { Feature, HomeText, Question } from '../lib/types/home.types';

export const home: HomeText = {
  pageTitle: {
    es: 'Quiltro, el bot de Discord',
    en: 'Quiltro, the Discord bot',
  },
  headline: {
    es: 'Un quiltro para tu servidor de Discord.',
    en: 'A trusty mutt for your Discord server.',
  },
  lede: {
    es: 'Pone música en tu canal de voz, revisa tus partidas de Valorant y CS2, y te dice cuánto está la UF o dónde está la bencina más barata. {count} comandos, todos con respuestas en español.',
    en: 'It plays music in your voice channel, looks up your Valorant and CS2 stats, and tells you the Chilean UF or where fuel is cheapest. {count} commands, all of them answering in Spanish.',
  },
  heroNote: {
    es: 'Gratis y sin permisos de administrador. Con «Agregar a mis apps» lo usas en cualquier chat, aunque el servidor no lo tenga.',
    en: 'Free, and no administrator permissions. With “Add to my apps” you can use it in any chat, even where the server does not have it.',
  },
  featuresTitle: {
    es: 'De todo un poco, como todo buen quiltro.',
    en: 'A bit of everything, like any good mutt.',
  },
  faqTitle: { es: 'Preguntas frecuentes', en: 'Frequent questions' },
  closing: {
    es: 'Llévalo a tu servidor en un minuto.',
    en: 'Bring it to your server in a minute.',
  },
  usedCommand: { es: 'usó', en: 'used' },
  repliesNote: {
    es: 'Respuestas reales del bot, con datos de ejemplo.',
    en: 'Real replies of the bot, with sample data. The bot answers in Spanish.',
  },
};

export const features: Feature[] = [
  {
    id: 'feature-music',
    title: { es: 'Música', en: 'Music' },
    text: {
      es: 'YouTube, Spotify y SoundCloud en tu canal de voz, con cola, filtros, letras, playlists guardadas, rol de DJ, votación para saltar y SponsorBlock.',
      en: 'YouTube, Spotify and SoundCloud in your voice channel, with a queue, filters, lyrics, saved playlists, a DJ role, vote skip and SponsorBlock.',
    },
    commands: ['music play', 'music queue', 'music lyrics', 'playlist save'],
    exampleId: 'music-play',
  },
  {
    id: 'feature-games',
    title: { es: 'Juegos', en: 'Games' },
    text: {
      es: 'Tu rango en Valorant, tu nivel de FACEIT o Premier en CS2, personajes de World of Warcraft, estadísticas de Battlefield, Black Desert SA y la guerra galáctica de Helldivers 2.',
      en: 'Your Valorant rank, your FACEIT level or Premier rating in CS2, World of Warcraft characters, Battlefield stats, Black Desert SA and the Helldivers 2 galactic war.',
    },
    commands: [
      'valorant',
      'cs2',
      'wow',
      'battlefield',
      'blackdesert',
      'helldivers',
    ],
    exampleId: 'helldivers',
  },
  {
    id: 'feature-chile',
    title: { es: 'Chile', en: 'Chile' },
    text: {
      es: 'UF, dólar y UTM con conversor, bencina más barata por comuna, sismos del CSN, seguimiento de envíos, saldo de la bip! y el contador de la Teletón.',
      en: 'UF, dollar and UTM with a converter, the cheapest fuel in each commune, earthquakes from the CSN, shipment tracking, bip! card balance and the Teletón counter.',
    },
    commands: ['rates', 'fuel', 'earthquake', 'tracking', 'bip', 'teleton'],
    exampleId: 'rates',
  },
];

export const questions: Question[] = [
  {
    question: { es: '¿Cuesta algo?', en: 'Does it cost anything?' },
    answer: {
      es: 'No. Quiltro es gratis y no tiene funciones pagadas.',
      en: 'No. Quiltro is free and has no paid features.',
    },
  },
  {
    question: {
      es: '¿Lee los mensajes del servidor?',
      en: 'Does it read the messages of the server?',
    },
    answer: {
      es: 'No. Solo recibe los comandos que usas; no pide a Discord el contenido de los mensajes ni la lista de miembros.',
      en: 'No. It only receives the commands you use; it does not ask Discord for the content of messages or the member list.',
    },
  },
  {
    question: {
      es: '¿Qué permisos necesita?',
      en: 'What permissions does it need?',
    },
    answer: {
      es: 'Ver canales, enviar mensajes con enlaces (también en hilos) y conectarse y hablar en canales de voz para la música. No pide permisos de administrador.',
      en: 'View channels, send messages with links (in threads too), and connect and speak in voice channels for music. It does not ask for administrator permissions.',
    },
  },
  {
    question: {
      es: '¿Qué pasa con los datos si lo saco del servidor?',
      en: 'What happens to the data if I remove it from the server?',
    },
    answer: {
      es: 'Se borran los ajustes, el historial de canciones y los anuncios de ese servidor. Las playlists son de cada persona y se quedan.',
      en: "That server's settings, song history and announcements are deleted. Playlists belong to each person and stay.",
    },
  },
  {
    question: {
      es: '¿Sirve fuera de Chile?',
      en: 'Does it work outside Chile?',
    },
    answer: {
      es: 'Sí. Los comandos de datos chilenos (UF, bencina, sismos, bip!) son para Chile; la música, los juegos y las herramientas sirven en cualquier parte. Las respuestas están en español.',
      en: 'Yes. The commands with Chilean data (UF, fuel, earthquakes, bip!) are for Chile; music, games and tools work anywhere. Replies are in Spanish.',
    },
  },
];
