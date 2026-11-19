import type { CategoryDefinition } from '../lib/types/commands.types';
import { Category } from '../lib/types/commands.types';

export const categories: CategoryDefinition[] = [
  {
    category: Category.Music,
    title: 'Música',
    anchor: 'category-music',
    commands: ['music', 'playlist'],
  },
  {
    category: Category.Games,
    title: 'Juegos',
    anchor: 'category-games',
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
    anchor: 'category-deals',
    commands: ['deals', 'steam', 'freegames', 'justwatch', 'solotodo'],
  },
  {
    category: Category.Chile,
    title: 'Chile',
    anchor: 'category-chile',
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
    anchor: 'category-utilities',
    commands: ['status', 'domain', 'stock', 'crypto', 'card', 'poll', 'ping'],
  },
];
