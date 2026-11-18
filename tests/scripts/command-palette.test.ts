// @vitest-environment happy-dom
import { beforeEach, describe, expect, it } from 'vitest';
import {
  describeCount,
  setupCommandPalette,
} from '../../src/scripts/command-palette';

const items = [
  {
    id: 'music-play',
    usage: '/music play <query>',
    command: 'music',
    search: 'music play <query> play a song musica',
  },
  {
    id: 'weather',
    usage: '/weather <search>',
    command: 'weather',
    search: 'weather <search> weather of a city chile',
  },
  {
    id: 'earthquake',
    usage: '/earthquake [source]',
    command: 'earthquake',
    search: 'earthquake [source] latest earthquakes chile',
  },
];

/** Renders a palette like CommandPalette.astro does, with the first entry active. */
function renderPalette(): HTMLElement {
  document.body.innerHTML = `
    <div data-command-palette>
      <input data-palette-input aria-activedescendant="palette-option-music-play" />
      <span data-palette-status></span>
      <ul data-palette-list>
        ${items
          .map(
            (item, index) => `<li id="palette-option-${item.id}" role="option"
              aria-selected="${index === 0}" data-id="${item.id}" data-usage="${item.usage}"
              data-command="${item.command}" data-search="${item.search}">${item.usage}</li>`,
          )
          .join('')}
      </ul>
      <p data-palette-empty hidden></p>
      ${items
        .map(
          (item, index) =>
            `<div data-preview="${item.id}" ${index === 0 ? '' : 'hidden'}></div>`,
        )
        .join('')}
    </div>`;

  const root = document.querySelector<HTMLElement>('[data-command-palette]');

  if (!root) {
    throw new Error('The palette was not rendered');
  }
  setupCommandPalette(root);

  return root;
}

/** Shortcuts to the parts of the rendered palette. */
function parts(root: HTMLElement) {
  const input = root.querySelector<HTMLInputElement>('[data-palette-input]');
  const status = root.querySelector<HTMLElement>('[data-palette-status]');
  const empty = root.querySelector<HTMLElement>('[data-palette-empty]');

  if (!input || !status || !empty) {
    throw new Error('The palette is missing a part');
  }

  return {
    input,
    status,
    empty,
    visibleIds: () =>
      [...root.querySelectorAll<HTMLElement>('[role="option"]')]
        .filter(option => !option.hidden)
        .map(option => option.dataset['id']),
    selectedId: () =>
      root.querySelector<HTMLElement>('[aria-selected="true"]')?.dataset['id'],
    shownPreview: () =>
      [...root.querySelectorAll<HTMLElement>('[data-preview]')]
        .filter(preview => !preview.hidden)
        .map(preview => preview.dataset['preview']),
  };
}

/** Types `text` in the input. */
function type(input: HTMLInputElement, text: string): void {
  input.value = text;
  input.dispatchEvent(new Event('input'));
}

/** Presses `key` in the input. */
function press(input: HTMLInputElement, key: string): void {
  input.dispatchEvent(new KeyboardEvent('keydown', { key, cancelable: true }));
}

describe('describeCount', () => {
  it('[ERROR] says zero results in plural', () => {
    expect(describeCount(0, 'karaoke')).toBe('0 resultados');
  });

  it('[SUCCESS] says nothing while the search is empty', () => {
    expect(describeCount(52, '  ')).toBe('');
  });

  it('[SUCCESS] uses the singular for one result', () => {
    expect(describeCount(1, 'ping')).toBe('1 resultado');
  });
});

describe('setupCommandPalette', () => {
  beforeEach(() => {
    document.body.innerHTML = '';
  });

  it('[ERROR] does nothing when a part of the palette is missing', () => {
    document.body.innerHTML = '<div data-command-palette></div>';
    const root = document.querySelector<HTMLElement>('[data-command-palette]');

    if (!root) {
      throw new Error('The palette was not rendered');
    }
    setupCommandPalette(root);

    expect(root.dataset['enhanced']).toBeUndefined();
  });

  it('[ERROR] says nothing matches and hides every preview when no entry matches', () => {
    const palette = parts(renderPalette());

    type(palette.input, 'karaoke');

    expect(palette.visibleIds()).toEqual([]);
    expect(palette.empty.hidden).toBe(false);
    expect(palette.empty.textContent).toContain('«karaoke»');
    expect(palette.status.textContent).toBe('0 resultados');
    expect(palette.shownPreview()).toEqual([]);
    expect(palette.input.hasAttribute('aria-activedescendant')).toBe(false);
  });

  it('[ERROR] ignores the arrow keys when nothing matches', () => {
    const palette = parts(renderPalette());

    type(palette.input, 'karaoke');
    press(palette.input, 'ArrowDown');

    expect(palette.selectedId()).toBeUndefined();
  });

  it('[ERROR] ignores a click outside the options', () => {
    const root = renderPalette();
    const palette = parts(root);

    root
      .querySelector('[data-palette-list]')
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(palette.selectedId()).toBe('music-play');
  });

  it('[ERROR] ignores a click on text that is not inside an option', () => {
    const root = renderPalette();
    const palette = parts(root);
    const text = document.createTextNode('');

    root.querySelector('[data-palette-list]')?.append(text);
    text.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(palette.selectedId()).toBe('music-play');
  });

  it('[SUCCESS] marks the palette as enhanced', () => {
    expect(renderPalette().dataset['enhanced']).toBe('true');
  });

  it('[SUCCESS] filters the list and activates the best match', () => {
    const palette = parts(renderPalette());

    type(palette.input, 'chile');

    expect(palette.visibleIds()).toEqual(['weather', 'earthquake']);
    expect(palette.selectedId()).toBe('weather');
    expect(palette.shownPreview()).toEqual(['weather']);
    expect(palette.input.getAttribute('aria-activedescendant')).toBe(
      'palette-option-weather',
    );
    expect(palette.status.textContent).toBe('2 resultados');
    expect(palette.empty.hidden).toBe(true);
  });

  it('[SUCCESS] moves the active entry with the arrow keys and wraps around', () => {
    const palette = parts(renderPalette());

    press(palette.input, 'ArrowDown');
    expect(palette.selectedId()).toBe('weather');

    press(palette.input, 'ArrowUp');
    press(palette.input, 'ArrowUp');
    expect(palette.selectedId()).toBe('earthquake');
    expect(palette.shownPreview()).toEqual(['earthquake']);
  });

  it('[SUCCESS] jumps to the first and last entry with Home and End while the input is empty', () => {
    const palette = parts(renderPalette());

    press(palette.input, 'End');
    expect(palette.selectedId()).toBe('earthquake');

    press(palette.input, 'Home');
    expect(palette.selectedId()).toBe('music-play');
  });

  it('[SUCCESS] leaves Home and End to the input while it has text', () => {
    const palette = parts(renderPalette());

    type(palette.input, 'e');
    const first = palette.selectedId();
    press(palette.input, 'End');

    expect(first).toBe('earthquake');
    expect(palette.selectedId()).toBe(first);
  });

  it('[SUCCESS] clears the search with Escape', () => {
    const palette = parts(renderPalette());

    type(palette.input, 'weather');
    press(palette.input, 'Escape');

    expect(palette.input.value).toBe('');
    expect(palette.visibleIds()).toEqual([
      'music-play',
      'weather',
      'earthquake',
    ]);
  });

  it('[SUCCESS] leaves Escape alone when the input is already empty', () => {
    const palette = parts(renderPalette());
    const event = new KeyboardEvent('keydown', {
      key: 'Escape',
      cancelable: true,
    });

    palette.input.dispatchEvent(event);

    expect(event.defaultPrevented).toBe(false);
  });

  it('[SUCCESS] activates the clicked entry and keeps the focus in the input', () => {
    const root = renderPalette();
    const palette = parts(root);

    root
      .querySelector('#palette-option-earthquake')
      ?.dispatchEvent(new MouseEvent('click', { bubbles: true }));

    expect(palette.selectedId()).toBe('earthquake');
    expect(document.activeElement).toBe(palette.input);
  });
});
