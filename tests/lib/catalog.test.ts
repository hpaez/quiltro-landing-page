import { describe, expect, it } from 'vitest';
import { buildCatalog } from '../../src/lib/catalog';
import { Category } from '../../src/lib/types/commands.types';
import type { CategoryDefinition } from '../../src/lib/types/commands.types';
import type { DiscordCommand } from '../../src/lib/types/discord.types';
import { DiscordOptionType } from '../../src/lib/types/discord.types';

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
    title: { es: 'Música', en: 'Music' },
    anchor: 'category-music',
    commands: ['music'],
  },
  {
    category: Category.Chile,
    title: { es: 'Chile', en: 'Chile' },
    anchor: 'category-chile',
    commands: ['earthquake', 'teleton'],
  },
  {
    category: Category.Games,
    title: { es: 'Juegos', en: 'Games' },
    anchor: 'category-games',
    commands: ['valorant'],
  },
  {
    category: Category.Utilities,
    title: { es: 'Utilidades', en: 'Tools' },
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
    const repeated = [
      ...definitions,
      {
        category: Category.Deals,
        title: { es: 'Ofertas', en: 'Deals' },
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
      [Category.Music, { es: 'Música', en: 'Music' }, 'category-music'],
      [Category.Chile, { es: 'Chile', en: 'Chile' }, 'category-chile'],
      [
        Category.Utilities,
        { es: 'Utilidades', en: 'Tools' },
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
        description: 'Checks that Quiltro is alive',
        entries: [
          {
            id: 'ping',
            usage: '/ping',
            description: 'Checks that Quiltro is alive',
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
        description: 'The latest earthquakes',
        arguments: [
          {
            name: 'source',
            description: 'Where the data comes from',
            required: true,
            choices: ['CSN', 'USGS'],
          },
          {
            name: 'min_magnitude',
            description: 'Smallest magnitude',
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
