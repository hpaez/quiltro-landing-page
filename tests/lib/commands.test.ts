import { mkdtemp, mkdir, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { afterEach, describe, expect, it, vi } from 'vitest';
import {
  FIXTURE_PATH,
  loadCommands,
  readCommandsConfig,
  readFixtureCommands,
} from '../../src/lib/commands';
import { CommandsSource } from '../../src/lib/types/commands.types';

const credentials = {
  DISCORD_CLIENT_ID: '1200000000000000000',
  DISCORD_CLIENT_SECRET: 'client-secret',
};
const ping = {
  id: '1',
  type: 1,
  name: 'ping',
  description: 'Checks that Quiltro is alive',
};

const folders: string[] = [];

/** Creates a temporary project folder with `content` as the fixture. */
async function projectWithFixture(content: string): Promise<string> {
  const root = await mkdtemp(join(tmpdir(), 'quiltro-landing-'));
  folders.push(root);
  await mkdir(join(root, 'tests', 'fixtures'), { recursive: true });
  await writeFile(join(root, FIXTURE_PATH), content);

  return root;
}

afterEach(async () => {
  await Promise.all(
    folders
      .splice(0)
      .map(folder => rm(folder, { recursive: true, force: true })),
  );
});

describe('readCommandsConfig', () => {
  it('[ERROR] rejects an unknown source', () => {
    expect(() => readCommandsConfig({ COMMANDS_SOURCE: 'api' })).toThrow(
      'COMMANDS_SOURCE must be "discord" or "fixture", not "api"',
    );
  });

  it('[ERROR] asks for both credentials when Discord is the source and none are set', () => {
    expect(() => readCommandsConfig({ COMMANDS_SOURCE: 'discord' })).toThrow(
      'COMMANDS_SOURCE is "discord" but DISCORD_CLIENT_ID and DISCORD_CLIENT_SECRET are missing',
    );
  });

  it('[ERROR] treats a blank client secret as missing', () => {
    expect(() =>
      readCommandsConfig({
        ...credentials,
        COMMANDS_SOURCE: 'discord',
        DISCORD_CLIENT_SECRET: '  ',
      }),
    ).toThrow(
      'COMMANDS_SOURCE is "discord" but DISCORD_CLIENT_SECRET is missing',
    );
  });

  it('[ERROR] asks for the application ID when only the client secret is set', () => {
    expect(() =>
      readCommandsConfig({
        COMMANDS_SOURCE: 'discord',
        DISCORD_CLIENT_SECRET: 'client-secret',
      }),
    ).toThrow('COMMANDS_SOURCE is "discord" but DISCORD_CLIENT_ID is missing');
  });

  it('[ERROR] does not accept the bot token in place of the client secret', () => {
    expect(() =>
      readCommandsConfig({
        COMMANDS_SOURCE: 'discord',
        DISCORD_TOKEN: 'bot-token',
        DISCORD_CLIENT_ID: '1200000000000000000',
      }),
    ).toThrow(
      'COMMANDS_SOURCE is "discord" but DISCORD_CLIENT_SECRET is missing',
    );
  });

  it('[SUCCESS] uses the fixture when no source is set, even with credentials', () => {
    expect(readCommandsConfig(credentials)).toEqual({
      source: CommandsSource.Fixture,
    });
  });

  it('[SUCCESS] uses Discord with the trimmed credentials', () => {
    expect(
      readCommandsConfig({
        COMMANDS_SOURCE: 'discord',
        DISCORD_CLIENT_ID: ' 1200000000000000000 ',
        DISCORD_CLIENT_SECRET: ' client-secret ',
      }),
    ).toEqual({
      source: CommandsSource.Discord,
      credentials: {
        applicationId: '1200000000000000000',
        clientSecret: 'client-secret',
      },
    });
  });
});

describe('readFixtureCommands', () => {
  it('[ERROR] fails when the fixture is missing', async () => {
    const root = await mkdtemp(join(tmpdir(), 'quiltro-landing-'));
    folders.push(root);

    await expect(readFixtureCommands(root)).rejects.toThrow('ENOENT');
  });

  it('[ERROR] fails when the fixture is not a list of commands', async () => {
    const root = await projectWithFixture('{"commands": []}');

    await expect(readFixtureCommands(root)).rejects.toThrow(
      'The list of commands is not what Discord returns',
    );
  });

  it('[SUCCESS] reads the commands in the fixture', async () => {
    const root = await projectWithFixture(JSON.stringify([ping]));

    await expect(readFixtureCommands(root)).resolves.toEqual([ping]);
  });

  it('[SUCCESS] reads the fixture of the project', async () => {
    const commands = await readFixtureCommands();

    expect(commands.length).toBeGreaterThan(0);
  });
});

describe('loadCommands', () => {
  it('[ERROR] does not call Discord when the credentials are missing', async () => {
    const fetchFn = vi.fn<typeof fetch>();

    await expect(
      loadCommands({ COMMANDS_SOURCE: 'discord' }, fetchFn),
    ).rejects.toThrow(
      'DISCORD_CLIENT_ID and DISCORD_CLIENT_SECRET are missing',
    );
    expect(fetchFn).not.toHaveBeenCalled();
  });

  it('[SUCCESS] reads from Discord when it is the source', async () => {
    const fetchFn = vi
      .fn<typeof fetch>()
      .mockResolvedValueOnce(
        new Response(JSON.stringify({ access_token: 'bearer-token' }), {
          status: 200,
        }),
      )
      .mockResolvedValueOnce(
        new Response(JSON.stringify([ping]), { status: 200 }),
      );

    await expect(
      loadCommands({ ...credentials, COMMANDS_SOURCE: 'discord' }, fetchFn),
    ).resolves.toEqual([ping]);
    expect(fetchFn).toHaveBeenCalledTimes(2);
  });

  it('[SUCCESS] reads the fixture by default without calling Discord', async () => {
    const fetchFn = vi.fn<typeof fetch>();

    const commands = await loadCommands({}, fetchFn);

    expect(commands.length).toBeGreaterThan(0);
    expect(fetchFn).not.toHaveBeenCalled();
  });
});
