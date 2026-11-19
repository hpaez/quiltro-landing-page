/** Facts about the bot the site needs. */
export interface BotInfo {
  /** Name of the bot. */
  name: string;
  /** Application ID of the bot in the Discord Developer Portal; it is public. */
  clientId: string;
  /** Permissions the bot asks for when added to a server, as Discord's bit field. */
  permissions: bigint;
}

/** Ways to install the bot, as Discord's `integration_type` numbers them. */
export enum InstallType {
  Guild = 0,
  User = 1,
}
