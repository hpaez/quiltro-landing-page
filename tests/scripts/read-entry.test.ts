// @vitest-environment happy-dom
import { describe, expect, it } from 'vitest';
import { readEntry } from '../../src/scripts/read-entry';

describe('readEntry', () => {
  it('[ERROR] reads missing attributes as empty texts', () => {
    expect(readEntry(document.createElement('li'))).toEqual({
      id: '',
      usage: '',
      command: '',
      searchText: '',
    });
  });

  it('[SUCCESS] reads the entry from its data attributes', () => {
    const element = document.createElement('li');
    element.dataset['id'] = 'music-play';
    element.dataset['usage'] = '/music play <query>';
    element.dataset['command'] = 'music';
    element.dataset['search'] = 'music play <query> musica';

    expect(readEntry(element)).toEqual({
      id: 'music-play',
      usage: '/music play <query>',
      command: 'music',
      searchText: 'music play <query> musica',
    });
  });
});
