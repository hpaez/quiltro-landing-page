import type { CategoryDefinition } from '../lib/types/commands.types';
import { Category } from '../lib/types/commands.types';

export const categories: CategoryDefinition[] = [
  {
    category: Category.Music,
    title: { es: 'Música', en: 'Music' },
    anchor: 'category-music',
    commands: ['music', 'playlist'],
  },
  {
    category: Category.Games,
    title: { es: 'Juegos', en: 'Games' },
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
    title: { es: 'Ofertas y entretenimiento', en: 'Deals and entertainment' },
    anchor: 'category-deals',
    commands: ['deals', 'steam', 'freegames', 'justwatch', 'solotodo'],
  },
  {
    category: Category.Chile,
    title: { es: 'Chile', en: 'Chile' },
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
    title: { es: 'Herramientas', en: 'Tools' },
    anchor: 'category-utilities',
    commands: ['status', 'domain', 'stock', 'crypto', 'card', 'poll', 'ping'],
  },
];
