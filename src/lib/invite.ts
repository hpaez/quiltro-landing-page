import type { BotInfo } from './types/bot.types';
import { InstallType } from './types/bot.types';

const AUTHORIZE_URL = 'https://discord.com/oauth2/authorize';

/**
 * Builds the link that installs the bot. Added to a server, it asks for the
 * bot and its slash commands with the permissions the bot needs; added to a
 * user's apps, it only asks for the slash commands, which then work in any
 * chat.
 *
 * @param bot - The bot.
 * @param type - Where to install it.
 * @returns The link to Discord's authorization page.
 */
export function buildInviteUrl(bot: BotInfo, type: InstallType): string {
  const url = new URL(AUTHORIZE_URL);
  url.searchParams.set('client_id', bot.clientId);
  url.searchParams.set('integration_type', String(type));

  if (type === InstallType.Guild) {
    url.searchParams.set('scope', 'bot applications.commands');
    url.searchParams.set('permissions', bot.permissions.toString());
  } else {
    url.searchParams.set('scope', 'applications.commands');
  }

  return url.toString();
}
