import type { APIRoute } from 'astro';
import { buildLocaleInitScript, localeSettings } from '../lib/locale';

export const GET: APIRoute = () =>
  new Response(buildLocaleInitScript(localeSettings), {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });
