/** Kind of application command, as Discord numbers it. */
export enum DiscordCommandType {
  ChatInput = 1,
  User = 2,
  Message = 3,
  PrimaryEntryPoint = 4,
}

/** Type of a slash command option, as Discord numbers it. */
export enum DiscordOptionType {
  SubCommand = 1,
  SubCommandGroup = 2,
  String = 3,
  Integer = 4,
  Boolean = 5,
  User = 6,
  Channel = 7,
  Role = 8,
  Mentionable = 9,
  Number = 10,
  Attachment = 11,
}

/** Texts in other languages, by Discord locale (`es-ES`, `es-419`). */
export type DiscordLocalizations = Record<string, string>;

/** A fixed value the user can pick for an option. */
export interface DiscordOptionChoice {
  /** Text Discord shows for the choice. */
  name: string;
  /** The text in other languages, by Discord locale (`es-419`); Discord sends `null` when there are none. */
  name_localizations?: DiscordLocalizations | null;
  /** Value the bot receives when the choice is picked. */
  value: string | number;
}

/** An option of a slash command: an argument, a subcommand or a group of subcommands. */
export interface DiscordCommandOption {
  /** What the option is: an argument type, a subcommand or a group. */
  type: DiscordOptionType;
  /** Name of the option (`query`, `play`). */
  name: string;
  /** Description Discord shows under the option. */
  description: string;
  /** The description in other languages, by Discord locale; Discord sends `null` when there are none. */
  description_localizations?: DiscordLocalizations | null;
  /** Whether the user must fill in the option; Discord leaves it out when it is optional. */
  required?: boolean;
  /** Whether the bot suggests values while the user types. */
  autocomplete?: boolean;
  /** Fixed values the user picks from. */
  choices?: DiscordOptionChoice[];
  /** Arguments of a subcommand, or subcommands of a group. */
  options?: DiscordCommandOption[];
}

/** An application command as `GET /applications/{id}/commands` returns it, with only the fields the site uses. */
export interface DiscordCommand {
  /** Snowflake ID Discord gave the command. */
  id: string;
  /** Kind of command; Discord leaves it out for slash commands in some responses. */
  type?: DiscordCommandType;
  /** Name of the command, without the slash (`music`). */
  name: string;
  /** Description Discord shows in the command list. */
  description: string;
  /** The description in other languages, by Discord locale; Discord sends `null` when there are none. */
  description_localizations?: DiscordLocalizations | null;
  /** Arguments, subcommands or groups of the command. */
  options?: DiscordCommandOption[];
}

/**
 * What the site needs to read the commands of the bot from Discord: the OAuth2
 * credentials of the application, not the token of the bot, which would give
 * full control of the bot.
 */
export interface DiscordCredentials {
  /** ID of the Discord application (`DISCORD_CLIENT_ID` in quiltro-bot). */
  applicationId: string;
  /** OAuth2 client secret of the application. */
  clientSecret: string;
}

/** The part of the answer of `POST /oauth2/token` the site uses. */
export interface DiscordAccessToken {
  /** Bearer token for the owner of the application. */
  access_token: string;
}
