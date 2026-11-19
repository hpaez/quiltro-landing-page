import { describe, expect, it } from 'vitest';
import {
  filterEntries,
  normalize,
  toPaletteEntries,
} from '../../src/lib/palette';
import type { CatalogSection } from '../../src/lib/types/commands.types';
import { Category } from '../../src/lib/types/commands.types';
import type { EmbedExample } from '../../src/lib/types/examples.types';

const entry = (id: string, usage: string, description: string) => ({
  id,
  usage,
  description,
  arguments: [],
});

const catalog: CatalogSection[] = [
  {
    category: Category.Music,
    title: 'Música',
    anchor: 'category-music',
    commands: [
      {
        name: 'music',
        description: 'Play music in your voice channel',
        entries: [
          entry(
            'music-play',
            '/music play <query>',
            'Play a song or a playlist',
          ),
          entry('music-pause', '/music pause', 'Pause the music'),
        ],
      },
    ],
  },
  {
    category: Category.Chile,
    title: 'Chile',
    anchor: 'category-chile',
    commands: [
      {
        name: 'weather',
        description: "Show today's weather for a city",
        entries: [
          entry(
            'weather',
            '/weather <search>',
            "Show today's weather for a city",
          ),
        ],
      },
      {
        name: 'earthquake',
        description: 'The 5 latest earthquakes',
        entries: [
          entry(
            'earthquake',
            '/earthquake [source]',
            'The 5 latest earthquakes',
          ),
        ],
      },
    ],
  },
  {
    category: Category.Utilities,
    title: 'Utilidades',
    anchor: 'category-utilities',
    commands: [
      {
        name: 'status',
        description: 'Check whether a service is up',
        entries: [
          entry('status', '/status [service]', 'Check whether a service is up'),
        ],
      },
    ],
  },
];

const example = (entryId: string): EmbedExample => ({
  entryId,
  invocation: `/${entryId}`,
  color: '#000000',
  fields: [],
});

const entries = toPaletteEntries(catalog, [
  example('weather'),
  example('music-play'),
]);
const ids = (list: { id: string }[]) => list.map(item => item.id);

describe('normalize', () => {
  it('[ERROR] returns an empty text for a query that is only slashes and spaces', () => {
    expect(normalize('  //  ')).toBe('');
  });

  it('[SUCCESS] drops accents, case, leading slashes and extra spaces', () => {
    expect(normalize('  /Música   Pública ')).toBe('musica publica');
  });
});

describe('toPaletteEntries', () => {
  it('[ERROR] ignores examples of entries that do not exist', () => {
    const list = toPaletteEntries(catalog, [example('teleton')]);

    expect(list.some(item => item.hasExample)).toBe(false);
  });

  it('[SUCCESS] lists the entries with an example first, in the order of the examples', () => {
    expect(ids(entries)).toEqual([
      'weather',
      'music-play',
      'music-pause',
      'earthquake',
      'status',
    ]);
  });

  it('[SUCCESS] keeps the entry, its command, its category and a normalized search text', () => {
    expect(entries[0]).toMatchObject({
      id: 'weather',
      usage: '/weather <search>',
      command: 'weather',
      categoryTitle: 'Chile',
      hasExample: true,
      searchText:
        "weather <search> show today's weather for a city show today's weather for a city chile",
    });
  });
});

describe('filterEntries', () => {
  it('[ERROR] returns nothing when a word matches no entry', () => {
    expect(filterEntries(entries, 'music karaoke')).toEqual([]);
  });

  it('[SUCCESS] returns every entry, in order, for an empty query', () => {
    expect(filterEntries(entries, '/')).toBe(entries);
  });

  it('[SUCCESS] puts the entries whose usage starts with the query first', () => {
    expect(ids(filterEntries(entries, '/music pl'))).toEqual([
      'music-play',
      'music-pause',
    ]);
  });

  it('[SUCCESS] matches the category in Spanish without accents', () => {
    expect(ids(filterEntries(entries, 'musica'))).toEqual([
      'music-play',
      'music-pause',
    ]);
  });

  it('[SUCCESS] ranks a command name match above a description match', () => {
    const list = toPaletteEntries(
      [
        {
          category: Category.Utilities,
          title: 'Utilidades',
          anchor: 'category-utilities',
          commands: [
            {
              name: 'ping',
              description: 'Replies with the weather of the bot',
              entries: [
                entry('ping', '/ping', 'Replies with the weather of the bot'),
              ],
            },
            {
              name: 'theweather',
              description: 'Another one',
              entries: [entry('theweather', '/theweather', 'Another one')],
            },
            {
              name: 'weather',
              description: 'Forecast',
              entries: [entry('weather', '/weather', 'Forecast')],
            },
          ],
        },
      ],
      [],
    );

    expect(ids(filterEntries(list, 'weather'))).toEqual([
      'weather',
      'theweather',
      'ping',
    ]);
  });
});
