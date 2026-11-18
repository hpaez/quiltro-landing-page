import type { FilterableEntry } from '../../lib/types/palette.types';

/** An entry of the command list, read back from the rendered HTML. */
export interface ListItem extends FilterableEntry {
  /** The element of the entry, marked with `data-entry`. */
  element: HTMLElement;
}
