import type { APIRoute } from 'astro';
import { examplesOf } from '../i18n/i18n';
import { DEFAULT_LOCALE } from '../i18n/locales';
import { buildEmbedColorsCss } from '../lib/embed-colors';

export const GET: APIRoute = () =>
  new Response(buildEmbedColorsCss(examplesOf(DEFAULT_LOCALE)), {
    headers: { 'Content-Type': 'text/css; charset=utf-8' },
  });
