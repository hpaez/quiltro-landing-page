import type { FilterableEntry } from '../lib/types/command-search.types';

/**
 * Reads back what the filter needs from an entry rendered with `data-id`, `data-usage`,
 * `data-command` and `data-search`. A missing attribute reads as an empty text.
 *
 * @param element - The rendered entry.
 * @returns The entry, ready for `filterEntries`.
 */
export function readEntry(element: HTMLElement): FilterableEntry {
  const { id = '', usage = '', command = '', search = '' } = element.dataset;

  return { id, usage, command, searchText: search };
}
