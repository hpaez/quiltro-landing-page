import { z } from 'zod';
import { discordCommandsSchema } from './discord.schemas';
import type { DiscordCommand, DiscordCredentials } from './types/discord.types';
import { DiscordCommandType } from './types/discord.types';

const DISCORD_API_URL = 'https://discord.com/api/v10';
const USER_AGENT = 'DiscordBot (https://quiltro.hpaez.dev, 1.0.0)';

/**
 * Validates a list of commands as Discord returns it and keeps only the slash commands.
 *
 * @param body - The parsed JSON, from the API or the fixture.
 * @returns The slash commands, without the fields the site does not use.
 * @throws Error when the body is not a list of commands.
 */
export function parseDiscordCommands(body: unknown): DiscordCommand[] {
  const result = discordCommandsSchema.safeParse(body);

  if (!result.success) {
    throw new Error(
      `The list of commands is not what Discord returns:\n${z.prettifyError(result.error)}`,
    );
  }

  return result.data.filter(
    command =>
      (command.type ?? DiscordCommandType.ChatInput) ===
      DiscordCommandType.ChatInput,
  );
}

/**
 * Reads the global commands the bot registered in Discord.
 *
 * @param credentials - Token and application ID of the bot.
 * @param fetchFn - The fetch to use; tests replace it.
 * @returns The slash commands of the bot.
 * @throws Error when Discord does not answer with a valid list of commands.
 */
export async function fetchDiscordCommands(
  credentials: DiscordCredentials,
  fetchFn: typeof fetch = fetch,
): Promise<DiscordCommand[]> {
  const response = await fetchFn(
    `${DISCORD_API_URL}/applications/${credentials.applicationId}/commands`,
    {
      headers: {
        'Authorization': `Bot ${credentials.token}`,
        'User-Agent': USER_AGENT,
      },
    },
  );

  if (!response.ok) {
    throw new Error(
      `Discord answered ${response.status} ${response.statusText} when listing the commands of application ${credentials.applicationId}`,
    );
  }

  return parseDiscordCommands(await response.json());
}
