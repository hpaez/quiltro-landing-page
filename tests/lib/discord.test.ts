import { describe, expect, it, vi } from 'vitest';
import {
  fetchDiscordCommands,
  parseDiscordCommands,
} from '../../src/lib/discord';
import {
  DiscordCommandType,
  DiscordOptionType,
} from '../../src/lib/types/discord.types';

const credentials = {
  applicationId: '1200000000000000000',
  clientSecret: 'client-secret',
};
const ACCESS_TOKEN = 'bearer-token';

const ping = {
  id: '1',
  application_id: '1200000000000000000',
  version: '1',
  type: DiscordCommandType.ChatInput,
  name: 'ping',
  description: 'Checks that Quiltro is alive',
  contexts: [0, 1, 2],
  integration_types: [0, 1],
  default_member_permissions: null,
  name_localizations: null,
  description_localizations: null,
  nsfw: false,
};

const music = {
  id: '2',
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
          description: 'Song or link',
          required: true,
          autocomplete: true,
          min_length: 1,
        },
      ],
    },
  ],
};

/** Builds a response with `body` and `status`. */
const response = (body: unknown, status = 200): Response =>
  new Response(JSON.stringify(body), {
    status,
    statusText: status === 200 ? 'OK' : 'Unauthorized',
  });

/**
 * Builds a fetch that first gives an access token and then answers the list of
 * commands with `body` and `status`.
 */
function answer(body: unknown, status = 200) {
  return vi
    .fn<typeof fetch>()
    .mockResolvedValueOnce(
      response({ access_token: ACCESS_TOKEN, token_type: 'Bearer' }),
    )
    .mockResolvedValueOnce(response(body, status));
}

/** Builds a fetch whose token request is answered with `body` and `status`. */
const tokenAnswer = (body: unknown, status = 200) =>
  vi.fn<typeof fetch>().mockResolvedValueOnce(response(body, status));

describe('parseDiscordCommands', () => {
  it('[ERROR] rejects a body that is not a list', () => {
    expect(() =>
      parseDiscordCommands({ message: '401: Unauthorized' }),
    ).toThrow('The list of commands is not what Discord returns');
  });

  it('[ERROR] rejects a command without a name', () => {
    expect(() => parseDiscordCommands([{ ...ping, name: '' }])).toThrow(
      'The list of commands is not what Discord returns',
    );
  });

  it('[ERROR] rejects an option with an unknown type', () => {
    const broken = { ...music, options: [{ ...music.options[0], type: 99 }] };

    expect(() => parseDiscordCommands([broken])).toThrow(
      'The list of commands is not what Discord returns',
    );
  });

  it('[SUCCESS] keeps only the fields the site uses', () => {
    expect(parseDiscordCommands([ping])).toEqual([
      {
        id: '1',
        type: DiscordCommandType.ChatInput,
        name: 'ping',
        description: 'Checks that Quiltro is alive',
        description_localizations: null,
      },
    ]);
  });

  it('[SUCCESS] keeps the translations of the descriptions and the choices', () => {
    const [command] = parseDiscordCommands([
      {
        ...ping,
        description_localizations: { 'es-419': 'Revisa que Quiltro esté vivo' },
        options: [
          {
            type: DiscordOptionType.String,
            name: 'mode',
            description: 'Mode',
            description_localizations: { 'es-ES': 'Modo' },
            choices: [
              {
                name: 'Fast',
                name_localizations: { 'es-419': 'Rápido' },
                value: 'fast',
              },
            ],
          },
        ],
      },
    ]);

    expect(command?.description_localizations).toEqual({
      'es-419': 'Revisa que Quiltro esté vivo',
    });
    expect(command?.options?.[0]?.description_localizations).toEqual({
      'es-ES': 'Modo',
    });
    expect(command?.options?.[0]?.choices?.[0]?.name_localizations).toEqual({
      'es-419': 'Rápido',
    });
  });

  it('[SUCCESS] keeps nested subcommands and their arguments', () => {
    const [command] = parseDiscordCommands([music]);

    expect(command?.options?.[0]?.options?.[0]).toEqual({
      type: DiscordOptionType.String,
      name: 'query',
      description: 'Song or link',
      required: true,
      autocomplete: true,
    });
  });

  it('[SUCCESS] leaves out context menu commands and keeps commands without a type', () => {
    const userMenu = {
      ...ping,
      id: '3',
      name: 'Profile',
      type: DiscordCommandType.User,
    };

    expect(
      parseDiscordCommands([ping, userMenu, music]).map(
        command => command.name,
      ),
    ).toEqual(['ping', 'music']);
  });
});

describe('fetchDiscordCommands', () => {
  it('[ERROR] fails with the status when Discord does not give a token', async () => {
    const fetchFn = tokenAnswer({ error: 'invalid_client' }, 401);

    await expect(fetchDiscordCommands(credentials, fetchFn)).rejects.toThrow(
      'Discord answered 401 Unauthorized when asked for a token of application 1200000000000000000',
    );
    expect(fetchFn).toHaveBeenCalledOnce();
  });

  it('[ERROR] fails when the answer of the token has no token', async () => {
    await expect(
      fetchDiscordCommands(credentials, tokenAnswer({ token_type: 'Bearer' })),
    ).rejects.toThrow(
      'Discord gave no access token for application 1200000000000000000',
    );
  });

  it('[ERROR] never puts the client secret in the error', async () => {
    const fetchFn = tokenAnswer({ error: 'invalid_client' }, 401);

    await expect(
      fetchDiscordCommands(credentials, fetchFn),
    ).rejects.not.toThrow('client-secret');
  });

  it('[ERROR] fails with the status when Discord does not answer OK', async () => {
    const fetchFn = answer({ message: '401: Unauthorized', code: 0 }, 401);

    await expect(fetchDiscordCommands(credentials, fetchFn)).rejects.toThrow(
      'Discord answered 401 Unauthorized when listing the commands of application 1200000000000000000',
    );
  });

  it('[ERROR] never puts the access token in the error', async () => {
    const fetchFn = answer({ message: '401: Unauthorized', code: 0 }, 401);

    await expect(
      fetchDiscordCommands(credentials, fetchFn),
    ).rejects.not.toThrow(ACCESS_TOKEN);
  });

  it('[ERROR] fails when the answer is not a list of commands', async () => {
    await expect(
      fetchDiscordCommands(credentials, answer([{ id: '1' }])),
    ).rejects.toThrow('The list of commands is not what Discord returns');
  });

  it('[SUCCESS] asks for a token with the client credentials and the narrowest scope', async () => {
    const fetchFn = answer([ping]);

    await fetchDiscordCommands(credentials, fetchFn);

    expect(fetchFn).toHaveBeenNthCalledWith(
      1,
      'https://discord.com/api/v10/oauth2/token',
      {
        method: 'POST',
        headers: {
          'Authorization': `Basic ${Buffer.from('1200000000000000000:client-secret').toString('base64')}`,
          'Content-Type': 'application/x-www-form-urlencoded',
          'User-Agent': 'DiscordBot (https://quiltro.hpaez.dev, 1.0.0)',
        },
        body: 'grant_type=client_credentials&scope=applications.commands.update',
      },
    );
  });

  it('[SUCCESS] calls the commands endpoint of the application with the access token', async () => {
    const fetchFn = answer([ping]);

    await fetchDiscordCommands(credentials, fetchFn);

    expect(fetchFn).toHaveBeenNthCalledWith(
      2,
      'https://discord.com/api/v10/applications/1200000000000000000/commands?with_localizations=true',
      {
        headers: {
          'Authorization': `Bearer ${ACCESS_TOKEN}`,
          'User-Agent': 'DiscordBot (https://quiltro.hpaez.dev, 1.0.0)',
        },
      },
    );
  });

  it('[SUCCESS] returns the slash commands', async () => {
    const commands = await fetchDiscordCommands(
      credentials,
      answer([ping, music]),
    );

    expect(commands.map(command => command.name)).toEqual(['ping', 'music']);
  });
});
