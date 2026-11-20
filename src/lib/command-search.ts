import type {
  CatalogCommand,
  CatalogEntry,
  CatalogSection,
} from './types/commands.types';
import type { FilterableEntry } from './types/command-search.types';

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
 * description of its command and the title of its category, all in every language and each text
 * once, normalized.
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
  const texts = new Set([
    entry.usage,
    ...Object.values(entry.description),
    ...Object.values(command.description),
    ...Object.values(section.title),
  ]);

  return normalize([...texts].join(' '));
}

/**
 * Filters the commands by what the user typed. Every word has to appear somewhere in the
 * entry; entries whose usage starts with the query come first, then the ones whose command
 * name contains the first word, then the rest, each group in its original order.
 *
 * @param entries - The entries, in their default order.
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
