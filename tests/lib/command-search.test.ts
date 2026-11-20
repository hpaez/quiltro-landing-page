import { describe, expect, it } from 'vitest';
import {
  filterEntries,
  normalize,
  searchTextOf,
} from '../../src/lib/command-search';
import type { FilterableEntry } from '../../src/lib/types/command-search.types';
import type { CatalogSection } from '../../src/lib/types/commands.types';
import { Category } from '../../src/lib/types/commands.types';
import type { LocalizedText } from '../../src/i18n/types/i18n.types';
import { Locale } from '../../src/i18n/types/i18n.types';

/**
 * @param english - A text, with its Spanish when it changes.
 * @param spanish - The text in both variants of Spanish.
 * @returns The text in every language.
 */
const text = (english: string, spanish = english): LocalizedText => ({
  [Locale.English]: english,
  [Locale.SpanishSpain]: spanish,
  [Locale.SpanishLatam]: spanish,
});

const entry = (id: string, usage: string, description: string) => ({
  id,
  usage,
  description: text(description),
  arguments: [],
});

const catalog: CatalogSection[] = [
  {
    category: Category.Music,
    title: text('Music', 'Música'),
    anchor: 'category-music',
    commands: [
      {
        name: 'music',
        description: text('Play music in your voice channel'),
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
    title: text('Chile', 'Chile'),
    anchor: 'category-chile',
    commands: [
      {
        name: 'weather',
        description: text("Show today's weather for a city"),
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
        description: text('The 5 latest earthquakes'),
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
    title: text('Tools', 'Herramientas'),
    anchor: 'category-utilities',
    commands: [
      {
        name: 'status',
        description: text('Check whether a service is up'),
        entries: [
          entry('status', '/status [service]', 'Check whether a service is up'),
        ],
      },
    ],
  },
];

/**
 * Lists the entries of a catalog the way the command list renders them.
 *
 * @param sections - The catalog.
 * @returns The entries, in the order of the catalog.
 */
const toEntries = (sections: CatalogSection[]): FilterableEntry[] =>
  sections.flatMap(section =>
    section.commands.flatMap(command =>
      command.entries.map(item => ({
        id: item.id,
        usage: item.usage,
        command: command.name,
        searchText: searchTextOf(item, command, section),
      })),
    ),
  );

const entries = toEntries(catalog);
const ids = (list: { id: string }[]) => list.map(item => item.id);

describe('normalize', () => {
  it('[ERROR] returns an empty text for a query that is only slashes and spaces', () => {
    expect(normalize('  //  ')).toBe('');
  });

  it('[SUCCESS] drops accents, case, leading slashes and extra spaces', () => {
    expect(normalize('  /Música   Pública ')).toBe('musica publica');
  });
});

describe('searchTextOf', () => {
  it('[SUCCESS] joins the usage, the descriptions and the category in every language', () => {
    const [music] = catalog;
    const command = music?.commands[0];
    const play = command?.entries[0];
    if (!music || !command || !play) {
      throw new Error('The test catalog changed');
    }

    expect(searchTextOf(play, command, music)).toBe(
      'music play <query> play a song or a playlist play music in your voice channel music musica',
    );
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

  it('[SUCCESS] matches the category in English too', () => {
    expect(ids(filterEntries(entries, 'tools'))).toEqual(['status']);
  });

  it('[SUCCESS] matches the category in Spanish without accents', () => {
    expect(ids(filterEntries(entries, 'musica'))).toEqual([
      'music-play',
      'music-pause',
    ]);
  });

  it('[SUCCESS] ranks a command name match above a description match', () => {
    const list = toEntries([
      {
        category: Category.Utilities,
        title: text('Tools', 'Herramientas'),
        anchor: 'category-utilities',
        commands: [
          {
            name: 'ping',
            description: text('Replies with the weather of the bot'),
            entries: [
              entry('ping', '/ping', 'Replies with the weather of the bot'),
            ],
          },
          {
            name: 'theweather',
            description: text('Another one'),
            entries: [entry('theweather', '/theweather', 'Another one')],
          },
          {
            name: 'weather',
            description: text('Forecast'),
            entries: [entry('weather', '/weather', 'Forecast')],
          },
        ],
      },
    ]);

    expect(ids(filterEntries(list, 'weather'))).toEqual([
      'weather',
      'theweather',
      'ping',
    ]);
  });
});
