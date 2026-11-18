import type { CategoryDefinition } from '../lib/types/commands.types';
import { Category } from '../lib/types/commands.types';

export const categories: CategoryDefinition[] = [
  {
    category: Category.Music,
    title: 'Música',
    commands: ['music', 'playlist'],
  },
  {
    category: Category.Games,
    title: 'Juegos',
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
    commands: ['deals', 'steam', 'freegames', 'justwatch', 'solotodo'],
  },
  {
    category: Category.Chile,
    title: 'Chile',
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
