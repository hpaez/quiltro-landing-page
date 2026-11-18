import type {
  CatalogCommand,
  CatalogEntry,
  CatalogSection,
} from './types/commands.types';
import type { EmbedExample } from './types/examples.types';
import type { FilterableEntry, PaletteEntry } from './types/palette.types';

/**
 * Lowercases a text, drops its accents and leading slashes, and collapses spaces,
 * so `/Música` and `musica` match.
 *
 * @param text - The text to normalize.
 * @returns The normalized text.
 */
export function normalize(text: string): string {
  return text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase()
    .replace(/^\s*\/+/, '')
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Builds the text the filters match an entry against: its usage and description, the
 * description of its command and the title of its category, normalized.
 *
 * @param entry - The entry.
 * @param command - The command it belongs to.
 * @param section - The category of the command.
 * @returns The normalized search text.
 */
export function searchTextOf(
  entry: CatalogEntry,
  command: CatalogCommand,
  section: CatalogSection,
): string {
  return normalize(
    [entry.usage, entry.description, command.description, section.title].join(
      ' ',
    ),
  );
}

/**
 * Lists every entry of the catalog for the palette: the ones with an example first, in the
 * order of the examples, then the rest in the order of the catalog.
 *
 * @param catalog - The catalog, grouped by category.
 * @param examples - The example replies.
 * @returns The entries of the palette.
 */
export function toPaletteEntries(
  catalog: CatalogSection[],
  examples: EmbedExample[],
): PaletteEntry[] {
  const exampleOrder = new Map(
    examples.map((example, index) => [example.entryId, index]),
  );
  const entries = catalog.flatMap(section =>
    section.commands.flatMap(command =>
      command.entries.map(entry => ({
        id: entry.id,
        usage: entry.usage,
        entry,
        command: command.name,
        categoryTitle: section.title,
        hasExample: exampleOrder.has(entry.id),
        searchText: searchTextOf(entry, command, section),
      })),
    ),
  );

  const byId = new Map(entries.map(item => [item.id, item]));
  const featured = examples
    .map(example => byId.get(example.entryId))
    .filter(item => item !== undefined);

  return [...featured, ...entries.filter(item => !item.hasExample)];
}

/**
 * Filters the palette by what the user typed. Every word has to appear somewhere in the
 * entry; entries whose usage starts with the query come first, then the ones whose command
 * name contains the first word, then the rest, each group in its original order.
 *
 * @param entries - The entries of the palette, in their default order.
 * @param query - What the user typed, with or without the slash.
 * @returns The matching entries, best first.
 */
export function filterEntries<T extends FilterableEntry>(
  entries: T[],
  query: string,
): T[] {
  const normalized = normalize(query);

  if (!normalized) {
    return entries;
  }

  const words = normalized.split(' ');
  const firstWord = normalized.replace(/ .*$/, '');

  return entries
    .filter(item => words.every(word => item.searchText.includes(word)))
    .map((item, index) => {
      let rank = 2;

      if (normalize(item.usage).startsWith(normalized)) {
        rank = 0;
      } else if (item.command.includes(firstWord)) {
        rank = 1;
      }

      return { item, rank, index };
    })
    .sort((a, b) => a.rank - b.rank || a.index - b.index)
    .map(({ item }) => item);
}
