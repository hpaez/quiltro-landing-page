import type {
  CatalogArgument,
  CatalogCommand,
  CatalogEntry,
  CatalogSection,
  CategoryDefinition,
} from './types/commands.types';
import { localize, translations } from '../i18n/i18n';
import { LOCALES } from '../i18n/locales';
import type { LocalizedText } from '../i18n/types/i18n.types';
import type {
  DiscordCommand,
  DiscordCommandOption,
  DiscordLocalizations,
} from './types/discord.types';
import { DiscordOptionType } from './types/discord.types';

const NESTING_TYPES = new Set([
  DiscordOptionType.SubCommand,
  DiscordOptionType.SubCommandGroup,
]);

/**
 * Writes a text of Discord in every language of the site: the translation the bot registered
 * for the language, or for its fallbacks, or else the text itself, which is English.
 *
 * @param text - The text as Discord shows it by default (English).
 * @param localizations - Its translations, by Discord locale.
 * @returns The text by language.
 */
export function localizeDiscordText(
  text: string,
  localizations?: DiscordLocalizations | null,
): LocalizedText {
  return localize(
    locale =>
      [locale, ...LOCALES[locale].fallbacks]
        .map(each => localizations?.[LOCALES[each].discordLocale])
        .find(found => found !== undefined) ?? text,
  );
}

/**
 * Turns the arguments of a command or subcommand into what the site shows, required ones first.
 *
 * @param options - The options of the command or subcommand.
 * @returns Its arguments.
 */
function toArguments(options: DiscordCommandOption[] = []): CatalogArgument[] {
  const args = options
    .filter(option => !NESTING_TYPES.has(option.type))
    .map(option => {
      const argument: CatalogArgument = {
        name: option.name,
        description: localizeDiscordText(
          option.description,
          option.description_localizations,
        ),
        required: option.required ?? false,
      };

      if (option.choices?.length) {
        argument.choices = option.choices.map(choice =>
          localizeDiscordText(choice.name, choice.name_localizations),
        );
      }

      return argument;
    });

  return [
    ...args.filter(arg => arg.required),
    ...args.filter(arg => !arg.required),
  ];
}

/**
 * Builds one entry: how to type it, what it does and its arguments.
 *
 * @param path - The command, and the group and subcommand when there are (`['music', 'play']`).
 * @param description - What it does, in every language.
 * @param options - Its options.
 * @returns The entry.
 */
function toEntry(
  path: string[],
  description: LocalizedText,
  options?: DiscordCommandOption[],
): CatalogEntry {
  const args = toArguments(options);
  const usage = [
    `/${path.join(' ')}`,
    ...args.map(arg => (arg.required ? `<${arg.name}>` : `[${arg.name}]`)),
  ].join(' ');

  return { id: path.join('-'), usage, description, arguments: args };
}

/**
 * Lists the ways to use a command: the command itself, or each of its subcommands, groups included.
 *
 * @param command - The command, as Discord returns it.
 * @returns The command and its entries.
 */
function toCatalogCommand(command: DiscordCommand): CatalogCommand {
  const options = command.options ?? [];
  const description = localizeDiscordText(
    command.description,
    command.description_localizations,
  );
  const subcommands = options.filter(option => NESTING_TYPES.has(option.type));

  if (subcommands.length === 0) {
    return {
      name: command.name,
      description,
      entries: [toEntry([command.name], description, options)],
    };
  }

  const entries = subcommands.flatMap(option => {
    if (option.type === DiscordOptionType.SubCommandGroup) {
      return (option.options ?? []).map(sub =>
        toEntry(
          [command.name, option.name, sub.name],
          localizeDiscordText(sub.description, sub.description_localizations),
          sub.options,
        ),
      );
    }

    return [
      toEntry(
        [command.name, option.name],
        localizeDiscordText(
          option.description,
          option.description_localizations,
        ),
        option.options,
      ),
    ];
  });

  return { name: command.name, description, entries };
}

/**
 * Groups the commands by category, in the order of the definitions.
 * Commands the definitions list but Discord no longer has are left out.
 *
 * @param commands - The slash commands of the bot.
 * @param definitions - The categories and the commands each one lists.
 * @returns One section per category that has commands.
 * @throws Error when a command is in no category, or in more than one.
 */
export function buildCatalog(
  commands: DiscordCommand[],
  definitions: CategoryDefinition[],
): CatalogSection[] {
  const listed = definitions.flatMap(definition => definition.commands);
  const repeated = [
    ...new Set(listed.filter((name, index) => listed.indexOf(name) !== index)),
  ];

  if (repeated.length > 0) {
    throw new Error(
      `These commands are in more than one category: ${repeated.join(', ')}`,
    );
  }

  const uncategorized = commands
    .map(command => command.name)
    .filter(name => !listed.includes(name));

  if (uncategorized.length > 0) {
    throw new Error(
      `These commands have no category, add them to src/data/categories.ts: ${uncategorized.join(', ')}`,
    );
  }

  const byName = new Map(commands.map(command => [command.name, command]));

  return definitions
    .map(definition => ({
      category: definition.category,
      title: translations({ id: definition.title }),
      anchor: definition.anchor,
      commands: definition.commands
        .map(name => byName.get(name))
        .filter(command => command !== undefined)
        .map(toCatalogCommand),
    }))
    .filter(section => section.commands.length > 0);
}
