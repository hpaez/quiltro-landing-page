import type { EmbedExample } from '../lib/types/examples.types';

export const examples: EmbedExample[] = [
  {
    entryId: 'music-play',
    invocation: '/music play Los Bunkers llueve sobre la ciudad',
    color: '#5865f2',
    title: '🎶 Sonando ahora',
    description: [
      '**Llueve sobre la ciudad**',
      'Los Bunkers',
      '',
      '▬▬▬▬🔘▬▬▬▬▬▬▬▬ 1:42 / 4:05',
    ],
    fields: [
      { name: '🔊 Volumen', value: ['100%'], inline: true },
      { name: '🔁 Repetir', value: ['Apagada'], inline: true },
      { name: '📚 En cola', value: ['3'], inline: true },
    ],
  },
  {
    entryId: 'weather',
    invocation: '/weather Santiago',
    color: '#fbbf24',
    author: 'Open-Meteo',
    description: ['🌤️ El tiempo hoy en **Santiago** está mayormente despejado'],
    fields: [
      { name: '🌡️ Temperatura (máx / mín)', value: ['29 °C / 12 °C'] },
      { name: '🍃 Viento', value: ['14 km/h'], inline: true },
      { name: '💨 Ráfagas', value: ['31 km/h'], inline: true },
      { name: '☔ Prob. de lluvia', value: ['0 %'], inline: true },
      { name: '😎 Índice UV', value: ['9, muy alto'] },
    ],
  },
  {
    entryId: 'rates',
    invocation: '/rates',
    color: '#d52b1e',
    author: 'Indicadores económicos de Chile',
    title: '🇨🇱 Indicadores de hoy',
    fields: [
      { name: 'UF', value: ['**$39.721,44**', 'al 18-11-2026'], inline: true },
      { name: 'Dólar', value: ['**$951,30**', 'al 18-11-2026'], inline: true },
      { name: 'Euro', value: ['**$1.098,12**', 'al 18-11-2026'], inline: true },
      { name: 'UTM', value: ['**$69.751**', 'noviembre 2026'], inline: true },
    ],
    footer: 'Datos de Banco Central de Chile y SII',
  },
  {
    entryId: 'earthquake',
    invocation: '/earthquake CSN',
    color: '#f1c40f',
    title: '🌋 Últimos 3 sismos de M 2,5 o más · Chile y alrededores',
    fields: [
      {
        name: '🟡 M 4,3',
        value: [
          '📍 38 km al O de Constitución',
          '⬇️ Profundidad: 24 km',
          '🕒 hace 2 horas',
        ],
      },
      {
        name: '🟢 M 3,1',
        value: [
          '📍 52 km al N de Calama',
          '⬇️ Profundidad: 110 km',
          '🕒 hace 5 horas',
        ],
      },
      {
        name: '🟢 M 2,8',
        value: [
          '📍 17 km al SO de Ovalle',
          '⬇️ Profundidad: 61 km',
          '🕒 hace 9 horas',
        ],
      },
    ],
    footer: 'Datos de Centro Sismológico Nacional Chile',
  },
  {
    entryId: 'fuel',
    invocation: '/fuel Ñuñoa',
    color: '#e67e22',
    title: '⛽ Bencina más barata en Ñuñoa',
    description: ['📍 Región Metropolitana · 18 estaciones informan precios'],
    fields: [
      {
        name: '⛽ Gasolina 93',
        value: [
          '1. **$1.249** · Av. Irarrázaval 3200',
          '2. **$1.255** · Av. Grecia 1890',
        ],
      },
      {
        name: '🚛 Diésel',
        value: [
          '1. **$1.031** · Av. Grecia 1890',
          '2. **$1.038** · Av. Macul 2410',
        ],
      },
    ],
    footer: 'Datos de la Comisión Nacional de Energía',
  },
  {
    entryId: 'helldivers',
    invocation: '/helldivers',
    color: '#ffe710',
    author: 'Helldivers 2',
    title: '📜 Orden Mayor',
    description: [
      'Liberen el sector Umlaut antes de que se cierre la ventana de suministros.',
    ],
    fields: [
      { name: '🎯 Objetivo', value: ['Liberar Fenrir III · **64 %**'] },
      { name: '🏅 Recompensa', value: ['50 medallas'], inline: true },
      { name: '⏳ Quedan', value: ['2 d 14 h'], inline: true },
    ],
    footer: '👥 184.302 Helldivers en combate · Datos de helldivers2.dev',
  },
];
