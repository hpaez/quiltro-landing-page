import { filterEntries } from '../lib/palette';
import type { PaletteOption } from './types/command-palette.types';

/**
 * Says how many entries match the search, for the live region. Nothing while the search
 * is empty, since then the list shows everything.
 *
 * @param count - How many entries are visible.
 * @param query - What the user typed.
 * @returns The text to show and announce.
 */
export function describeCount(count: number, query: string): string {
  if (!query.trim()) {
    return '';
  }

  return count === 1 ? '1 resultado' : `${count} resultados`;
}

/**
 * Turns the server-rendered palette into a working one: typing filters the list, the arrow
 * keys and clicks move the active entry, and the preview follows the active entry.
 * Without this script the palette still shows the list and the first example.
 *
 * @param root - The element marked with `data-command-palette`.
 */
export function setupCommandPalette(root: HTMLElement): void {
  const input = root.querySelector<HTMLInputElement>('[data-palette-input]');
  const list = root.querySelector<HTMLElement>('[data-palette-list]');
  const status = root.querySelector<HTMLElement>('[data-palette-status]');
  const empty = root.querySelector<HTMLElement>('[data-palette-empty]');

  if (!input || !list || !status || !empty) {
    return;
  }

  const previews = [...root.querySelectorAll<HTMLElement>('[data-preview]')];
  const options: PaletteOption[] = [
    ...list.querySelectorAll<HTMLElement>('[role="option"]'),
  ].map(element => ({
    id: element.dataset['id'] ?? '',
    usage: element.dataset['usage'] ?? '',
    command: element.dataset['command'] ?? '',
    searchText: element.dataset['search'] ?? '',
    element,
  }));

  let visible = options;
  let active = 0;

  const activate = (index: number): void => {
    for (const option of options) {
      option.element.setAttribute('aria-selected', 'false');
    }

    const current = visible[index];

    if (!current) {
      input.removeAttribute('aria-activedescendant');
      for (const preview of previews) {
        preview.hidden = true;
      }
      return;
    }

    active = index;
    current.element.setAttribute('aria-selected', 'true');
    input.setAttribute('aria-activedescendant', current.element.id);
    current.element.scrollIntoView({ block: 'nearest' });

    for (const preview of previews) {
      preview.hidden = preview.dataset['preview'] !== current.id;
    }
  };

  const render = (query: string): void => {
    visible = filterEntries(options, query);
    const shown = new Set(visible.map(option => option.id));

    for (const option of options) {
      option.element.hidden = !shown.has(option.id);
    }
    for (const option of visible) {
      list.append(option.element);
    }

    empty.hidden = visible.length > 0;
    empty.textContent = `Ningún comando coincide con «${query.trim()}». Prueba con el nombre en inglés, como weather o music.`;
    status.textContent = describeCount(visible.length, query);
    activate(0);
  };

  input.addEventListener('input', () => {
    render(input.value);
  });

  input.addEventListener('keydown', event => {
    if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
      event.preventDefault();
      const step = event.key === 'ArrowDown' ? 1 : -1;
      const count = visible.length;

      if (count > 0) {
        activate((active + step + count) % count);
      }
    } else if (event.key === 'Home' || event.key === 'End') {
      if (visible.length > 0 && input.value === '') {
        event.preventDefault();
        activate(event.key === 'Home' ? 0 : visible.length - 1);
      }
    } else if (event.key === 'Escape' && input.value !== '') {
      event.preventDefault();
      input.value = '';
      render('');
    }
  });

  list.addEventListener('click', event => {
    const target =
      event.target instanceof Element
        ? event.target.closest('[role="option"]')
        : null;
    const index = visible.findIndex(option => option.element === target);

    if (index >= 0) {
      activate(index);
      input.focus();
    }
  });

  root.dataset['enhanced'] = 'true';
}
