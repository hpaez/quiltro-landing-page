import type { FilterableEntry } from '../../lib/types/command-search.types';

/** An entry of the command list, read back from the rendered HTML. */
export interface ListItem extends FilterableEntry {
  /** The element of the entry, marked with `data-entry`. */
  element: HTMLElement;
}

/** Texts the command filter shows, in one language. */
export interface ListMessages {
  /** How many entries match. */
  count: (count: number) => string;
  /** What to say when nothing matches the query. */
  empty: (query: string) => string;
}
