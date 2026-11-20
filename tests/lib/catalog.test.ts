import { describe, expect, it } from 'vitest';
import { translations } from '../../src/i18n/i18n';
import type { LocalizedText } from '../../src/i18n/types/i18n.types';
import { Locale } from '../../src/i18n/types/i18n.types';
import { buildCatalog, localizeDiscordText } from '../../src/lib/catalog';
import { Category } from '../../src/lib/types/commands.types';
import type { CategoryDefinition } from '../../src/lib/types/commands.types';
import type { DiscordCommand } from '../../src/lib/types/discord.types';
import { DiscordOptionType } from '../../src/lib/types/discord.types';

/**
 * @param text - A text with no translations.
 * @returns The same text in every language, as the catalog writes it.
 */
const same = (text: string): LocalizedText => ({
  [Locale.English]: text,
  [Locale.SpanishSpain]: text,
  [Locale.SpanishLatam]: text,
});

const ping: DiscordCommand = {
  id: '1',
  name: 'ping',
  description: 'Checks that Quiltro is alive',
};

const earthquake: DiscordCommand = {
  id: '2',
  name: 'earthquake',
  description: 'The latest earthquakes',
  options: [
    {
      type: DiscordOptionType.Number,
      name: 'min_magnitude',
      description: 'Smallest magnitude',
    },
    {
      type: DiscordOptionType.String,
      name: 'source',
      description: 'Where the data comes from',
      required: true,
      choices: [
        { name: 'CSN', value: 'csn' },
        { name: 'USGS', value: 'usgs' },
      ],
    },
  ],
};

const music: DiscordCommand = {
  id: '3',
  name: 'music',
  description: 'Play music',
  options: [
    {
      type: DiscordOptionType.SubCommand,
      name: 'play',
      description: 'Play a song',
      options: [
        {
          type: DiscordOptionType.String,
          name: 'query',
          description: 'Song',
          required: true,
        },
      ],
    },
    {
      type: DiscordOptionType.SubCommand,
      name: 'pause',
      description: 'Pause the music',
    },
    {
      type: DiscordOptionType.SubCommandGroup,
      name: 'filter',
      description: 'Audio filters',
      options: [
        {
          type: DiscordOptionType.SubCommand,
          name: 'set',
          description: 'Turn a filter on',
          options: [
            {
              type: DiscordOptionType.String,
              name: 'effect',
              description: 'Filter',
              required: true,
            },
          ],
        },
        {
          type: DiscordOptionType.SubCommand,
          name: 'clear',
          description: 'Turn filters off',
        },
      ],
    },
  ],
};

const definitions: CategoryDefinition[] = [
  {
    category: Category.Music,
    title: 'categories.music',
    anchor: 'category-music',
    commands: ['music'],
  },
  {
    category: Category.Chile,
    title: 'categories.chile',
    anchor: 'category-chile',
    commands: ['earthquake', 'teleton'],
  },
  {
    category: Category.Games,
    title: 'categories.games',
    anchor: 'category-games',
    commands: ['valorant'],
  },
  {
    category: Category.Utilities,
    title: 'categories.utilities',
    anchor: 'category-utilities',
    commands: ['ping'],
  },
];

describe('buildCatalog', () => {
  it('[ERROR] names the commands that have no category', () => {
    const fuel: DiscordCommand = {
      id: '4',
      name: 'fuel',
      description: 'Fuel prices',
    };

    expect(() => buildCatalog([ping, fuel], definitions)).toThrow(
      'These commands have no category, add them to src/data/categories.ts: fuel',
    );
  });

  it('[ERROR] names the commands that are in more than one category', () => {
    const repeated: CategoryDefinition[] = [
      ...definitions,
      {
        category: Category.Deals,
        title: 'categories.deals',
        anchor: 'category-deals',
        commands: ['ping', 'music'],
      },
    ];

    expect(() => buildCatalog([ping], repeated)).toThrow(
      'These commands are in more than one category: ping, music',
    );
  });

  it('[SUCCESS] groups the commands in the order of the definitions and leaves out empty categories', () => {
    const catalog = buildCatalog([ping, earthquake, music], definitions);

    expect(
      catalog.map(section => [section.category, section.title, section.anchor]),
    ).toEqual([
      [
        Category.Music,
        translations({ id: 'categories.music' }),
        'category-music',
      ],
      [
        Category.Chile,
        translations({ id: 'categories.chile' }),
        'category-chile',
      ],
      [
        Category.Utilities,
        translations({ id: 'categories.utilities' }),
        'category-utilities',
      ],
    ]);
  });

  it('[SUCCESS] leaves out the commands Discord no longer has', () => {
    const [, chile] = buildCatalog([ping, earthquake, music], definitions);

    expect(chile?.commands.map(command => command.name)).toEqual([
      'earthquake',
    ]);
  });

  it('[SUCCESS] lists a command without subcommands as a single entry', () => {
    const [, , utilities] = buildCatalog(
      [ping, earthquake, music],
      definitions,
    );

    expect(utilities?.commands).toEqual([
      {
        name: 'ping',
        description: same('Checks that Quiltro is alive'),
        entries: [
          {
            id: 'ping',
            usage: '/ping',
            description: same('Checks that Quiltro is alive'),
            arguments: [],
          },
        ],
      },
    ]);
  });

  it('[SUCCESS] puts required arguments first and lists the names of the choices', () => {
    const chile = buildCatalog([earthquake], definitions).find(
      section => section.category === Category.Chile,
    );

    expect(chile?.commands[0]?.entries).toEqual([
      {
        id: 'earthquake',
        usage: '/earthquake <source> [min_magnitude]',
        description: same('The latest earthquakes'),
        arguments: [
          {
            name: 'source',
            description: same('Where the data comes from'),
            required: true,
            choices: [same('CSN'), same('USGS')],
          },
          {
            name: 'min_magnitude',
            description: same('Smallest magnitude'),
            required: false,
          },
        ],
      },
    ]);
  });

  it('[SUCCESS] lists one entry per subcommand, groups included', () => {
    const [musicSection] = buildCatalog([music], definitions);

    expect(
      musicSection?.commands[0]?.entries.map(entry => [entry.id, entry.usage]),
    ).toEqual([
      ['music-play', '/music play <query>'],
      ['music-pause', '/music pause'],
      ['music-filter-set', '/music filter set <effect>'],
      ['music-filter-clear', '/music filter clear'],
    ]);
  });

  it('[SUCCESS] handles a group without subcommands', () => {
    const empty: DiscordCommand = {
      id: '5',
      name: 'music',
      description: 'Play music',
      options: [
        {
          type: DiscordOptionType.SubCommandGroup,
          name: 'filter',
          description: 'Filters',
        },
      ],
    };

    const [musicSection] = buildCatalog([empty], definitions);

    expect(musicSection?.commands[0]?.entries).toEqual([]);
  });
});

describe('localizeDiscordText', () => {
  it('[ERROR] keeps the English text when Discord has no translations', () => {
    expect(localizeDiscordText('Play music', null)).toEqual(same('Play music'));
    expect(localizeDiscordText('Play music')).toEqual(same('Play music'));
  });

  it('[SUCCESS] takes the translation of each language from its Discord locale', () => {
    expect(
      localizeDiscordText('Fuel prices', {
        'es-ES': 'Precios de la gasolina',
        'es-419': 'Precios de la bencina',
      }),
    ).toEqual({
      [Locale.English]: 'Fuel prices',
      [Locale.SpanishSpain]: 'Precios de la gasolina',
      [Locale.SpanishLatam]: 'Precios de la bencina',
    });
  });

  it('[SUCCESS] gives Spain the Latin American text when it has none of its own', () => {
    expect(
      localizeDiscordText('Fuel prices', { 'es-419': 'Precios' })[
        Locale.SpanishSpain
      ],
    ).toBe('Precios');
  });

  it('[SUCCESS] translates descriptions and choices of the commands', () => {
    const fuel: DiscordCommand = {
      id: '6',
      name: 'ping',
      description: 'Checks',
      description_localizations: { 'es-419': 'Revisa' },
      options: [
        {
          type: DiscordOptionType.String,
          name: 'mode',
          description: 'Mode',
          description_localizations: { 'es-419': 'Modo' },
          choices: [
            {
              name: 'Fast',
              name_localizations: { 'es-419': 'Rápido' },
              value: 'f',
            },
          ],
        },
      ],
    };

    const [entry] =
      buildCatalog([fuel], definitions)[0]?.commands[0]?.entries ?? [];

    expect(entry?.description[Locale.SpanishLatam]).toBe('Revisa');
    expect(entry?.arguments[0]?.description[Locale.SpanishSpain]).toBe('Modo');
    expect(entry?.arguments[0]?.choices?.[0]).toEqual({
      [Locale.English]: 'Fast',
      [Locale.SpanishSpain]: 'Rápido',
      [Locale.SpanishLatam]: 'Rápido',
    });
  });
});
