import { t } from '../i18n/i18n';
import { parseLocale } from '../i18n/locales';
import { filterEntries } from '../lib/command-search';
import { LOCALE_CHANGE_EVENT } from './locale';
import { readEntry } from './read-entry';
import type { ListItem, ListMessages } from './types/command-list.types';

/**
 * @param doc - The document.
 * @returns The texts of the filter in the language the page shows.
 */
function messagesOf(doc: Document): ListMessages {
  const locale = parseLocale(doc.documentElement.dataset['locale']);

  return {
    count: count =>
      t({ id: 'commands.resultCount', params: { count }, locale }),
    empty: query => t({ id: 'commands.noResults', params: { query }, locale }),
  };
}

/**
 * Says how many entries match, or nothing when there is no query.
 *
 * @param count - How many entries match.
 * @param query - What the user typed.
 * @param messages - The texts in the language of the page.
 * @returns The text for the status line.
 */
export function describeCount(
  count: number,
  query: string,
  messages: ListMessages,
): string {
  return query.trim() ? messages.count(count) : '';
}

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
  ].map(element => ({ ...readEntry(element), element }));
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

    const messages = messagesOf(root.ownerDocument);
    empty.hidden = shown.size > 0;
    empty.textContent = messages.empty(query.trim());
    status.textContent = describeCount(shown.size, query, messages);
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

  root.ownerDocument.addEventListener(LOCALE_CHANGE_EVENT, () => {
    render(input.value);
  });

  filter.hidden = false;
  root.dataset['enhanced'] = 'true';
}
