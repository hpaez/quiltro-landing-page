import type { FilterableEntry } from '../../lib/types/palette.types';

/** An option of the palette list, read back from the rendered HTML. */
export interface PaletteOption extends FilterableEntry {
  /** The `role="option"` element of the entry. */
  element: HTMLElement;
}
