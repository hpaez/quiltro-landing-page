import type { APIRoute } from 'astro';
import {
  buildSiteInitScript,
  localeSettings,
  themeSettings,
} from '../lib/locale';

export const GET: APIRoute = () =>
  new Response(buildSiteInitScript(localeSettings, themeSettings), {
    headers: { 'Content-Type': 'text/javascript; charset=utf-8' },
  });
