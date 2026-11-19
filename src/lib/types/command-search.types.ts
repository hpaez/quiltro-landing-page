/** What the command filter needs to know about an entry. */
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
