import type { ExampleSet } from '../types/i18n.types';

export const examplesEn: ExampleSet = [
  {
    entryId: 'music-play',
    invocation: '/music play Los Bunkers llueve sobre la ciudad',
    color: '#5865f2',
    title: '🎶 Now playing',
    description: [
      '**Llueve sobre la ciudad**',
      'Los Bunkers',
      '',
      '▬▬▬▬🔘▬▬▬▬▬▬▬▬ 1:42 / 4:05',
    ],
    fields: [
      { name: '🔊 Volume', value: ['100%'], inline: true },
      { name: '🔁 Repeat', value: ['Off'], inline: true },
      { name: '📚 Queued', value: ['3'], inline: true },
    ],
  },
  {
    entryId: 'weather',
    invocation: '/weather Santiago',
    color: '#fbbf24',
    author: 'Open-Meteo',
    description: ["🌤️ Today's weather in **Santiago**: mostly clear"],
    fields: [
      { name: '🌡️ Temperature (max / min)', value: ['29 °C / 12 °C'] },
      { name: '🍃 Wind', value: ['14 km/h'], inline: true },
      { name: '💨 Gusts', value: ['31 km/h'], inline: true },
      { name: '☔ Chance of rain', value: ['0 %'], inline: true },
      { name: '😎 UV index', value: ['9, very high'] },
    ],
  },
  {
    entryId: 'rates',
    invocation: '/rates',
    color: '#d52b1e',
    author: 'Economic indicators of Chile',
    title: "🇨🇱 Today's indicators",
    fields: [
      {
        name: 'UF',
        value: ['**CLP 39,721.44**', 'as of 11/18/2026'],
        inline: true,
      },
      {
        name: 'Dollar',
        value: ['**CLP 951.30**', 'as of 11/18/2026'],
        inline: true,
      },
      {
        name: 'Euro',
        value: ['**CLP 1,098.12**', 'as of 11/18/2026'],
        inline: true,
      },
      { name: 'UTM', value: ['**CLP 69,751**', 'November 2026'], inline: true },
    ],
    footer: 'Data from the Central Bank of Chile and SII',
  },
  {
    entryId: 'earthquake',
    invocation: '/earthquake CSN',
    color: '#f1c40f',
    title: '🌋 Latest 3 earthquakes of M 2.5 or more · Chile and surroundings',
    fields: [
      {
        name: '🟡 M 4.3',
        value: [
          '📍 38 km west of Constitución',
          '⬇️ Depth: 24 km',
          '🕒 2 hours ago',
        ],
      },
      {
        name: '🟢 M 3.1',
        value: [
          '📍 52 km north of Calama',
          '⬇️ Depth: 110 km',
          '🕒 5 hours ago',
        ],
      },
      {
        name: '🟢 M 2.8',
        value: [
          '📍 17 km southwest of Ovalle',
          '⬇️ Depth: 61 km',
          '🕒 9 hours ago',
        ],
      },
    ],
    footer: 'Data from Centro Sismológico Nacional Chile',
  },
  {
    entryId: 'fuel',
    invocation: '/fuel Ñuñoa',
    color: '#e67e22',
    title: '⛽ Cheapest fuel in Ñuñoa',
    description: ['📍 Región Metropolitana · 18 stations report prices'],
    fields: [
      {
        name: '⛽ Gasoline 93',
        value: [
          '1. **CLP 1,249** · Av. Irarrázaval 3200',
          '2. **CLP 1,255** · Av. Grecia 1890',
        ],
      },
      {
        name: '🚛 Diesel',
        value: [
          '1. **CLP 1,031** · Av. Grecia 1890',
          '2. **CLP 1,038** · Av. Macul 2410',
        ],
      },
    ],
    footer: 'Data from the Comisión Nacional de Energía',
  },
  {
    entryId: 'helldivers',
    invocation: '/helldivers',
    color: '#ffe710',
    author: 'Helldivers 2',
    title: '📜 Major Order',
    description: [
      'Liberate the Umlaut sector before the supply window closes.',
    ],
    fields: [
      { name: '🎯 Objective', value: ['Liberate Fenrir III · **64%**'] },
      { name: '🏅 Reward', value: ['50 medals'], inline: true },
      { name: '⏳ Remaining', value: ['2 d 14 h'], inline: true },
    ],
    footer: '👥 184,302 Helldivers in combat · Data from helldivers2.dev',
  },
];
