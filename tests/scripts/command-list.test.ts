// @vitest-environment happy-dom
import { afterEach, beforeEach, describe, expect, it } from 'vitest';
import { setupCommandList } from '../../src/scripts/command-list';
import { applyLocale } from '../../src/scripts/locale';

/** Renders an entry like CommandList.astro does. */
function entry(
  id: string,
  command: string,
  usage: string,
  search: string,
): string {
  return `<div data-entry data-id="${id}" data-usage="${usage}" data-command="${command}" data-search="${search}">${usage}</div>`;
}

/** Renders a command list with two categories, like CommandList.astro does. */
function renderList(): HTMLElement {
  document.body.innerHTML = `
    <section data-command-list>
      <div data-list-filter hidden>
        <input data-list-input />
        <span data-list-status></span>
      </div>
      <p data-list-empty hidden></p>
      <section id="category-music" data-category-block>
        <article id="music" data-command-block>
          <ul>
            ${entry('music-play', 'music', '/music play <query>', 'music play <query> play a song musica')}
            ${entry('music-pause', 'music', '/music pause', 'music pause pause the music musica')}
          </ul>
        </article>
      </section>
      <section id="category-chile" data-category-block>
        <article id="weather" data-command-block>
          ${entry('weather', 'weather', '/weather <search>', 'weather <search> weather of a city chile')}
        </article>
        <article id="fuel" data-command-block>
          ${entry('fuel', 'fuel', '/fuel <commune>', 'fuel <commune> cheapest gas stations chile')}
        </article>
      </section>
    </section>`;

  const root = document.querySelector<HTMLElement>('[data-command-list]');

  if (!root) {
    throw new Error('The list was not rendered');
  }
  setupCommandList(root);

  return root;
}

/** Shortcuts to the parts of the rendered list. */
function parts(root: HTMLElement) {
  const input = root.querySelector<HTMLInputElement>('[data-list-input]');
  const filter = root.querySelector<HTMLElement>('[data-list-filter]');
  const status = root.querySelector<HTMLElement>('[data-list-status]');
  const empty = root.querySelector<HTMLElement>('[data-list-empty]');

  if (!input || !filter || !status || !empty) {
    throw new Error('The list is missing a part');
  }

  const visible = (selector: string, key: string) =>
    [...root.querySelectorAll<HTMLElement>(selector)]
      .filter(element => !element.hidden)
      .map(element => element.dataset[key] ?? element.id);

  return {
    input,
    filter,
    status,
    empty,
    entries: () => visible('[data-entry]', 'id'),
    commands: () => visible('[data-command-block]', 'none'),
    categories: () => visible('[data-category-block]', 'none'),
  };
}

/** Types `text` in the filter. */
function type(input: HTMLInputElement, text: string): void {
  input.value = text;
  input.dispatchEvent(new Event('input'));
}

describe('setupCommandList', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  afterEach(() => {
    document.documentElement.lang = '';
  });

  it('[ERROR] leaves the filter hidden when a part of the list is missing', () => {
    document.body.innerHTML =
      '<section data-command-list><div data-list-filter hidden></div></section>';
    const root = document.querySelector<HTMLElement>('[data-command-list]');

    if (!root) {
      throw new Error('The list was not rendered');
    }
    setupCommandList(root);

    expect(root.querySelector<HTMLElement>('[data-list-filter]')?.hidden).toBe(
      true,
    );
    expect(root.dataset['enhanced']).toBeUndefined();
  });

  it('[ERROR] hides everything and says nothing matches when no entry matches', () => {
    const list = parts(renderList());

    type(list.input, 'karaoke');

    expect(list.entries()).toEqual([]);
    expect(list.commands()).toEqual([]);
    expect(list.categories()).toEqual([]);
    expect(list.empty.hidden).toBe(false);
    expect(list.empty.textContent).toContain('«karaoke»');
    expect(list.status.textContent).toBe('0 resultados');
  });

  it('[SUCCESS] shows the filter once the script runs', () => {
    const list = parts(renderList());

    expect(list.filter.hidden).toBe(false);
  });

  it('[SUCCESS] hides the entries that do not match and the groups left empty', () => {
    const list = parts(renderList());

    type(list.input, 'chile gas');

    expect(list.entries()).toEqual(['fuel']);
    expect(list.commands()).toEqual(['fuel']);
    expect(list.categories()).toEqual(['category-chile']);
    expect(list.status.textContent).toBe('1 resultado');
    expect(list.empty.hidden).toBe(true);
  });

  it('[SUCCESS] keeps a command while one of its subcommands matches, in catalog order', () => {
    const list = parts(renderList());

    type(list.input, 'pause');

    expect(list.entries()).toEqual(['music-pause']);
    expect(list.commands()).toEqual(['music']);
  });

  it('[SUCCESS] shows the whole list again with Escape', () => {
    const list = parts(renderList());

    type(list.input, 'weather');
    list.input.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', cancelable: true }),
    );

    expect(list.input.value).toBe('');
    expect(list.entries()).toEqual([
      'music-play',
      'music-pause',
      'weather',
      'fuel',
    ]);
    expect(list.status.textContent).toBe('');
  });

  it('[SUCCESS] leaves Escape alone when the filter is already empty', () => {
    const list = parts(renderList());
    const event = new KeyboardEvent('keydown', {
      key: 'Escape',
      cancelable: true,
    });

    list.input.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
  });

  it('[SUCCESS] talks in English when the page is in English', () => {
    document.documentElement.lang = 'en';
    const list = parts(renderList());

    type(list.input, 'karaoke');

    expect(list.status.textContent).toBe('0 results');
    expect(list.empty.textContent).toBe(
      'No command matches “karaoke”. Try another word.',
    );

    type(list.input, 'gas');

    expect(list.status.textContent).toBe('1 result');
  });

  it('[SUCCESS] says it again in the new language when the page changes language', () => {
    document.documentElement.lang = 'es';
    const list = parts(renderList());
    type(list.input, 'weather');

    applyLocale(document, 'en');

    expect(list.status.textContent).toBe('1 result');
  });
});
