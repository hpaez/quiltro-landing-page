import type { APIRoute } from 'astro';
import { categories } from '../data/categories';
import { buildCatalog } from '../lib/catalog';
import { loadCommands } from '../lib/commands';
import { renderOgImage } from '../lib/og-image';

export const GET: APIRoute = async () => {
  const catalog = buildCatalog(await loadCommands(), categories);
  const commandCount = catalog.reduce(
    (total, section) => total + section.commands.length,
    0,
  );
  const png = await renderOgImage({ commandCount });

  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
