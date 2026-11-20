import type { EmbedExample } from '../../lib/types/examples.types';
import type { ExampleSet } from '../types/i18n.types';
import { examplesEs419 } from './es-419';

/** What changes in the replies of Spain: the bot says gasolina where Latin America says bencina. */
const OVERRIDES: Record<string, Partial<EmbedExample>> = {
  fuel: { title: '⛽ Gasolina más barata en Ñuñoa' },
};

export const examplesEsES: ExampleSet = examplesEs419.map(example => ({
  ...example,
  ...OVERRIDES[example.entryId],
}));
