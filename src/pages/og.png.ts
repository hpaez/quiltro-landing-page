import type { APIRoute } from 'astro';
import { categories } from '../data/categories';
import { examples } from '../data/examples';
import { buildCatalog } from '../lib/catalog';
import { loadCommands } from '../lib/commands';
import { renderOgImage } from '../lib/og-image';
import { toPaletteEntries } from '../lib/palette';

export const GET: APIRoute = async () => {
  const catalog = buildCatalog(await loadCommands(), categories);
  const commandCount = catalog.reduce(
    (total, section) => total + section.commands.length,
    0,
  );
  const usages = toPaletteEntries(catalog, examples)
    .slice(0, 4)
    .map(entry => entry.usage);
  const png = await renderOgImage({ commandCount, usages });

  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
