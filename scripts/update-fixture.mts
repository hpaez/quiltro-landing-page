import { writeFile } from 'node:fs/promises';
import { FIXTURE_PATH, readCommandsConfig } from '../src/lib/commands';
import { fetchDiscordCommands } from '../src/lib/discord';
import { CommandsSource } from '../src/lib/types/commands.types';

const config = readCommandsConfig({
  ...process.env,
  COMMANDS_SOURCE: CommandsSource.Discord,
});

if (config.source !== CommandsSource.Discord) {
  throw new Error('The fixture can only be updated from Discord');
}

const commands = await fetchDiscordCommands(config.credentials);
await writeFile(FIXTURE_PATH, `${JSON.stringify(commands, null, 2)}\n`);
process.stdout.write(`Saved ${commands.length} commands to ${FIXTURE_PATH}\n`);
