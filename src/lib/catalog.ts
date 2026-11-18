import type {
  CatalogArgument,
  CatalogCommand,
  CatalogEntry,
  CatalogSection,
  CategoryDefinition,
} from './types/commands.types';
import type {
  DiscordCommand,
  DiscordCommandOption,
} from './types/discord.types';
import { DiscordOptionType } from './types/discord.types';

const NESTING_TYPES = new Set([
  DiscordOptionType.SubCommand,
  DiscordOptionType.SubCommandGroup,
]);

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
        description: option.description,
        required: option.required ?? false,
      };

      if (option.choices?.length) {
        argument.choices = option.choices.map(choice => choice.name);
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
 * @param description - What it does.
 * @param options - Its options.
 * @returns The entry.
 */
function toEntry(
  path: string[],
  description: string,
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
  const subcommands = options.filter(option => NESTING_TYPES.has(option.type));

  if (subcommands.length === 0) {
    return {
      name: command.name,
      description: command.description,
      entries: [toEntry([command.name], command.description, options)],
    };
  }

  const entries = subcommands.flatMap(option => {
    if (option.type === DiscordOptionType.SubCommandGroup) {
      return (option.options ?? []).map(sub =>
        toEntry(
          [command.name, option.name, sub.name],
          sub.description,
          sub.options,
        ),
      );
    }

    return [
      toEntry([command.name, option.name], option.description, option.options),
    ];
  });

  return { name: command.name, description: command.description, entries };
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
      title: definition.title,
      anchor: definition.anchor,
      commands: definition.commands
        .map(name => byName.get(name))
        .filter(command => command !== undefined)
        .map(toCatalogCommand),
    }))
    .filter(section => section.commands.length > 0);
}
