import { filterEntries } from '../lib/palette';
import { describeCount } from './command-palette';
import type { ListItem } from './types/command-list.types';

/**
 * Hides a group when none of its entries is visible.
 *
 * @param groups - The groups (commands or categories).
 */
function hideEmptyGroups(groups: HTMLElement[]): void {
  for (const group of groups) {
    const entries = [...group.querySelectorAll<HTMLElement>('[data-entry]')];

    group.hidden = entries.every(entry => entry.hidden);
  }
}

/**
 * Turns on the filter of the command list: typing hides the entries that do not match, and
 * the commands and categories left empty. The list keeps the order of the catalog.
 * Without this script the filter stays hidden and the whole list shows.
 *
 * @param root - The element marked with `data-command-list`.
 */
export function setupCommandList(root: HTMLElement): void {
  const filter = root.querySelector<HTMLElement>('[data-list-filter]');
  const input = root.querySelector<HTMLInputElement>('[data-list-input]');
  const status = root.querySelector<HTMLElement>('[data-list-status]');
  const empty = root.querySelector<HTMLElement>('[data-list-empty]');

  if (!filter || !input || !status || !empty) {
    return;
  }

  const items: ListItem[] = [
    ...root.querySelectorAll<HTMLElement>('[data-entry]'),
  ].map(element => ({
    id: element.dataset['id'] ?? '',
    usage: element.dataset['usage'] ?? '',
    command: element.dataset['command'] ?? '',
    searchText: element.dataset['search'] ?? '',
    element,
  }));
  const commands = [
    ...root.querySelectorAll<HTMLElement>('[data-command-block]'),
  ];
  const categories = [
    ...root.querySelectorAll<HTMLElement>('[data-category-block]'),
  ];

  const render = (query: string): void => {
    const shown = new Set(filterEntries(items, query).map(item => item.id));

    for (const item of items) {
      item.element.hidden = !shown.has(item.id);
    }
    hideEmptyGroups(commands);
    hideEmptyGroups(categories);

    empty.hidden = shown.size > 0;
    empty.textContent = `Ningún comando coincide con «${query.trim()}». Prueba con el nombre en inglés o con otra palabra.`;
    status.textContent = describeCount(shown.size, query);
  };

  input.addEventListener('input', () => {
    render(input.value);
  });

  input.addEventListener('keydown', event => {
    if (event.key === 'Escape' && input.value !== '') {
      event.preventDefault();
      input.value = '';
      render('');
    }
  });

  filter.hidden = false;
  root.dataset['enhanced'] = 'true';
}
