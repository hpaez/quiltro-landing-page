import type { CatalogEntry } from './commands.types';

/** What the palette filter needs to know about an entry. */
export interface FilterableEntry {
  /** ID of the catalog entry (`music-play`). */
  id: string;
  /** How to type it (`/music play <query>`). */
  usage: string;
  /** Name of the command it belongs to, without the slash (`music`). */
  command: string;
  /** Lowercase text without accents the filter matches against. */
  searchText: string;
}

/** A catalog entry as the command palette lists it. */
export interface PaletteEntry extends FilterableEntry {
  /** The entry: usage, description and arguments. */
  entry: CatalogEntry;
  /** Heading of its category, in Spanish. */
  categoryTitle: string;
  /** Whether there is an example reply for it. */
  hasExample: boolean;
}
