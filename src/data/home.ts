import type { Feature, Question } from '../lib/types/home.types';

export const features: Feature[] = [
  {
    id: 'feature-music',
    title: 'features.music.title',
    text: 'features.music.text',
    commands: ['music play', 'music queue', 'music lyrics', 'playlist save'],
    exampleId: 'music-play',
  },
  {
    id: 'feature-games',
    title: 'features.games.title',
    text: 'features.games.text',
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
    title: 'features.chile.title',
    text: 'features.chile.text',
    commands: ['rates', 'fuel', 'earthquake', 'tracking', 'bip', 'teleton'],
    exampleId: 'rates',
  },
];

export const questions: Question[] = [
  { question: 'faq.cost.question', answer: 'faq.cost.answer' },
  { question: 'faq.language.question', answer: 'faq.language.answer' },
  { question: 'faq.messages.question', answer: 'faq.messages.answer' },
  { question: 'faq.permissions.question', answer: 'faq.permissions.answer' },
  { question: 'faq.data.question', answer: 'faq.data.answer' },
  {
    question: 'faq.outsideChile.question',
    answer: 'faq.outsideChile.answer',
  },
];
