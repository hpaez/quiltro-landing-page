/* eslint-disable camelcase */
import { z } from 'zod';
import type {
  DiscordCommand,
  DiscordCommandOption,
  DiscordOptionChoice,
} from './types/discord.types';
import { DiscordCommandType, DiscordOptionType } from './types/discord.types';

export const discordLocalizationsSchema = z
  .record(z.string(), z.string())
  .nullable();

export const discordOptionChoiceSchema: z.ZodType<DiscordOptionChoice> =
  z.object({
    name: z.string(),
    name_localizations: discordLocalizationsSchema.exactOptional(),
    value: z.union([z.string(), z.number()]),
  });

export const discordCommandOptionSchema: z.ZodType<DiscordCommandOption> =
  z.object({
    type: z.enum(DiscordOptionType),
    name: z.string().min(1),
    description: z.string(),
    description_localizations: discordLocalizationsSchema.exactOptional(),
    required: z.boolean().exactOptional(),
    autocomplete: z.boolean().exactOptional(),
    choices: z.array(discordOptionChoiceSchema).exactOptional(),
    get options() {
      return z.array(discordCommandOptionSchema).exactOptional();
    },
  });

export const discordCommandSchema: z.ZodType<DiscordCommand> = z.object({
  id: z.string().min(1),
  type: z.enum(DiscordCommandType).exactOptional(),
  name: z.string().min(1),
  description: z.string(),
  description_localizations: discordLocalizationsSchema.exactOptional(),
  options: z.array(discordCommandOptionSchema).exactOptional(),
});

export const discordCommandsSchema = z.array(discordCommandSchema);
