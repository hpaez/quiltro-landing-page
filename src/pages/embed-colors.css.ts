import type { APIRoute } from 'astro';
import { examples } from '../data/examples';
import { buildEmbedColorsCss } from '../lib/embed-colors';

export const GET: APIRoute = () =>
  new Response(buildEmbedColorsCss(examples), {
    headers: { 'Content-Type': 'text/css; charset=utf-8' },
  });
