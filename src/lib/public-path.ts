/**
 * Turns the path Astro gives a page into the address the site serves it at. Astro builds
 * `terminos.html` and `index.html`, and Cloudflare serves them at `/terminos` and `/`.
 *
 * @param pathname - The path of the page, as `Astro.url.pathname`.
 * @returns The public path, without `.html` or `index`.
 */
export function toPublicPath(pathname: string): string {
  const path = pathname
    .replace(/(^|\/)index\.html$/, '$1')
    .replace(/\.html$/, '');

  return path === '' ? '/' : path;
}
