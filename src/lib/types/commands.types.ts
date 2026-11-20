import type { LocalizedText, MessageKey } from '../../i18n/types/i18n.types';
import type { DiscordCredentials } from './discord.types';

/** Where the build reads the commands from. */
export enum CommandsSource {
  Discord = 'discord',
  Fixture = 'fixture',
}

/** Group a command is listed under on the site. */
export enum Category {
  Music = 'music',
  Games = 'games',
  Deals = 'deals',
  Chile = 'chile',
  Utilities = 'utilities',
}

/** Read the commands from the Discord API, with the bot's credentials. */
export interface DiscordCommandsConfig {
  /** Always `CommandsSource.Discord`. */
  source: CommandsSource.Discord;
  /** Credentials to call the Discord API. */
  credentials: DiscordCredentials;
}

/** Read the commands from the saved Discord response in `tests/fixtures/commands.json`. */
export interface FixtureCommandsConfig {
  /** Always `CommandsSource.Fixture`. */
  source: CommandsSource.Fixture;
}

/** Where the build reads the commands from, and what it needs for it. */
export type CommandsConfig = DiscordCommandsConfig | FixtureCommandsConfig;

/** A category and the commands listed under it, in the order the site shows them. */
export interface CategoryDefinition {
  /** The category. */
  category: Category;
  /** Key of the heading of the category on the site. */
  title: MessageKey;
  /** Anchor of the category on the page (`category-music`); it must not match a command name. */
  anchor: string;
  /** Names of the commands in the category, without the slash. */
  commands: string[];
}

/** An argument of a command, ready to show. */
export interface CatalogArgument {
  /** Name of the argument (`query`). */
  name: string;
  /** Description of the argument, in every language. */
  description: LocalizedText;
  /** Whether the user must fill it in. */
  required: boolean;
  /** Names of the fixed values the user picks from, in every language, when the argument has them. */
  choices?: LocalizedText[];
}

/** One way to use a command: the command itself, or one of its subcommands. */
export interface CatalogEntry {
  /** Anchor of the entry on the page (`music-play`). */
  id: string;
  /** How to type it, with required arguments in `<>` and optional ones in `[]` (`/music play <query>`). */
  usage: string;
  /** What it does, in every language. */
  description: LocalizedText;
  /** Its arguments, required ones first. */
  arguments: CatalogArgument[];
}

/** A command and the ways to use it. */
export interface CatalogCommand {
  /** Name of the command, without the slash (`music`). */
  name: string;
  /** What the command does, in every language. */
  description: LocalizedText;
  /** The command itself when it has no subcommands, otherwise one entry per subcommand. */
  entries: CatalogEntry[];
}

/** A category with its commands, ready to render. */
export interface CatalogSection {
  /** The category. */
  category: Category;
  /** Heading of the category, in every language. */
  title: LocalizedText;
  /** Anchor of the category on the page (`category-music`). */
  anchor: string;
  /** Commands of the category, in the order of its definition. */
  commands: CatalogCommand[];
}
