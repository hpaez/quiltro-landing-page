import { z } from 'zod';
import { discordCommandsSchema } from './discord.schemas';
import type {
  DiscordAccessToken,
  DiscordCommand,
  DiscordCredentials,
} from './types/discord.types';
import { DiscordCommandType } from './types/discord.types';

const DISCORD_API_URL = 'https://discord.com/api/v10';
const USER_AGENT = 'DiscordBot (https://quiltro.hpaez.dev, 1.0.0)';
/** The narrowest scope that can read the commands with a client credentials token. */
const COMMANDS_SCOPE = 'applications.commands.update';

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
 * Gets a short-lived bearer token with the OAuth2 client credentials grant.
 *
 * @param credentials - ID and client secret of the application.
 * @param fetchFn - The fetch to use; tests replace it.
 * @returns The access token.
 * @throws Error when Discord does not give a token. The error never has the secret.
 */
async function fetchAccessToken(
  credentials: DiscordCredentials,
  fetchFn: typeof fetch,
): Promise<string> {
  const basic = Buffer.from(
    `${credentials.applicationId}:${credentials.clientSecret}`,
  ).toString('base64');
  const response = await fetchFn(`${DISCORD_API_URL}/oauth2/token`, {
    method: 'POST',
    headers: {
      'Authorization': `Basic ${basic}`,
      'Content-Type': 'application/x-www-form-urlencoded',
      'User-Agent': USER_AGENT,
    },
    body: new URLSearchParams([
      ['grant_type', 'client_credentials'],
      ['scope', COMMANDS_SCOPE],
    ]).toString(),
  });

  if (!response.ok) {
    throw new Error(
      `Discord answered ${response.status} ${response.statusText} when asked for a token of application ${credentials.applicationId}`,
    );
  }

  const body = (await response.json()) as Partial<DiscordAccessToken>;
  if (typeof body.access_token !== 'string' || body.access_token === '') {
    throw new Error(
      `Discord gave no access token for application ${credentials.applicationId}`,
    );
  }

  return body.access_token;
}

/**
 * Reads the global commands the bot registered in Discord, with their texts in
 * every language the bot translates them to. It authenticates
 * with the OAuth2 client credentials of the application, never with the token
 * of the bot.
 *
 * @param credentials - ID and client secret of the application.
 * @param fetchFn - The fetch to use; tests replace it.
 * @returns The slash commands of the bot.
 * @throws Error when Discord does not answer with a valid list of commands.
 */
export async function fetchDiscordCommands(
  credentials: DiscordCredentials,
  fetchFn: typeof fetch = fetch,
): Promise<DiscordCommand[]> {
  const accessToken = await fetchAccessToken(credentials, fetchFn);
  const response = await fetchFn(
    `${DISCORD_API_URL}/applications/${credentials.applicationId}/commands?with_localizations=true`,
    {
      headers: {
        'Authorization': `Bearer ${accessToken}`,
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
