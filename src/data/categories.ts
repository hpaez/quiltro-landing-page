import type { CategoryDefinition } from '../lib/types/commands.types';
import { Category } from '../lib/types/commands.types';

export const categories: CategoryDefinition[] = [
  {
    category: Category.Music,
    title: 'Música',
    anchor: 'musica',
    commands: ['music', 'playlist'],
  },
  {
    category: Category.Games,
    title: 'Juegos',
    anchor: 'juegos',
    commands: [
      'valorant',
      'cs2',
      'wow',
      'battlefield',
      'blackdesert',
      'helldivers',
    ],
  },
  {
    category: Category.Deals,
    title: 'Ofertas y entretenimiento',
    anchor: 'ofertas',
    commands: ['deals', 'steam', 'freegames', 'justwatch', 'solotodo'],
  },
  {
    category: Category.Chile,
    title: 'Chile',
    anchor: 'chile',
    commands: [
      'rates',
      'fuel',
      'earthquake',
      'tracking',
      'bip',
      'teleton',
      'weather',
      'airquality',
    ],
  },
  {
    category: Category.Utilities,
    title: 'Utilidades',
    anchor: 'utilidades',
    commands: [
      'status',
      'domain',
      'stock',
      'crypto',
      'card',
      'ask',
      'poll',
      'ping',
    ],
  },
];
