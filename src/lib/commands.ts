import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fetchDiscordCommands, parseDiscordCommands } from './discord';
import type { CommandsConfig } from './types/commands.types';
import { CommandsSource } from './types/commands.types';
import type { DiscordCommand } from './types/discord.types';

export const FIXTURE_PATH = join('tests', 'fixtures', 'commands.json');

/**
 * Checks whether a value is one of the known sources.
 *
 * @param value - The value of `COMMANDS_SOURCE`.
 * @returns Whether it is a `CommandsSource`.
 */
function isCommandsSource(value: string): value is CommandsSource {
  return (Object.values(CommandsSource) as string[]).includes(value);
}

/**
 * Works out where to read the commands from, out of the environment.
 *
 * @param env - The environment variables (`COMMANDS_SOURCE`, `DISCORD_CLIENT_ID`, `DISCORD_CLIENT_SECRET`).
 * @returns The source, with the credentials when it is Discord.
 * @throws Error when `COMMANDS_SOURCE` is unknown, or it is `discord` and a credential is missing.
 */
export function readCommandsConfig(env: NodeJS.ProcessEnv): CommandsConfig {
  const value = env['COMMANDS_SOURCE'] ?? CommandsSource.Fixture;

  if (!isCommandsSource(value)) {
    throw new Error(
      `COMMANDS_SOURCE must be "${CommandsSource.Discord}" or "${CommandsSource.Fixture}", not "${value}"`,
    );
  }

  if (value === CommandsSource.Fixture) {
    return { source: CommandsSource.Fixture };
  }

  const applicationId = env['DISCORD_CLIENT_ID']?.trim();
  const clientSecret = env['DISCORD_CLIENT_SECRET']?.trim();
  const missing = [
    applicationId ? undefined : 'DISCORD_CLIENT_ID',
    clientSecret ? undefined : 'DISCORD_CLIENT_SECRET',
  ].filter(name => name !== undefined);

  if (!applicationId || !clientSecret) {
    throw new Error(
      `COMMANDS_SOURCE is "${CommandsSource.Discord}" but ${missing.join(' and ')} ${missing.length > 1 ? 'are' : 'is'} missing`,
    );
  }

  return {
    source: CommandsSource.Discord,
    credentials: { applicationId, clientSecret },
  };
}

/**
 * Reads the saved Discord response in `tests/fixtures/commands.json`.
 *
 * @param root - Folder the fixture path is relative to.
 * @returns The slash commands in the fixture.
 * @throws Error when the file is missing or is not a valid list of commands.
 */
export async function readFixtureCommands(
  root: string = process.cwd(),
): Promise<DiscordCommand[]> {
  const content = await readFile(join(root, FIXTURE_PATH), 'utf-8');

  return parseDiscordCommands(JSON.parse(content));
}

/**
 * Loads the commands of the bot from the source the environment picks.
 *
 * @param env - The environment variables.
 * @param fetchFn - The fetch to use for Discord; tests replace it.
 * @returns The slash commands of the bot.
 */
export async function loadCommands(
  env: NodeJS.ProcessEnv = process.env,
  fetchFn: typeof fetch = fetch,
): Promise<DiscordCommand[]> {
  const config = readCommandsConfig(env);

  if (config.source === CommandsSource.Discord) {
    return fetchDiscordCommands(config.credentials, fetchFn);
  }

  return readFixtureCommands();
}
