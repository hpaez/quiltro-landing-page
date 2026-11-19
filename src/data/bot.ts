import type { BotInfo } from '../lib/types/bot.types';

export const PERMISSIONS = {
  viewChannel: 1n << 10n,
  sendMessages: 1n << 11n,
  embedLinks: 1n << 14n,
  connect: 1n << 20n,
  speak: 1n << 21n,
  sendMessagesInThreads: 1n << 38n,
};

export const botInfo: BotInfo = {
  name: 'Quiltro',
  clientId: '1126776407515734046',
  permissions: Object.values(PERMISSIONS).reduce((all, bit) => all | bit, 0n),
};
