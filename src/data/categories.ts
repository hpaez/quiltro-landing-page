import type { CategoryDefinition } from '../lib/types/commands.types';
import { Category } from '../lib/types/commands.types';

export const categories: CategoryDefinition[] = [
  {
    category: Category.Music,
    title: 'categories.music',
    anchor: 'category-music',
    commands: ['music', 'playlist'],
  },
  {
    category: Category.Games,
    title: 'categories.games',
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
    title: 'categories.deals',
    anchor: 'category-deals',
    commands: ['deals', 'steam', 'freegames', 'justwatch', 'solotodo'],
  },
  {
    category: Category.Chile,
    title: 'categories.chile',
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
    title: 'categories.utilities',
    anchor: 'category-utilities',
    commands: [
      'status',
      'domain',
      'stock',
      'crypto',
      'card',
      'poll',
      'config',
      'ping',
    ],
  },
];
