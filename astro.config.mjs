import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://jarvis.hpaez.dev',
  build: {
    format: 'file',
  },
  compressHTML: false,
  security: {
    csp: true,
  },
  markdown: {
    syntaxHighlight: false,
  },
  vite: {
    build: {
      assetsInlineLimit: 0,
    },
    ssr: {
      external: ['satori', '@resvg/resvg-js'],
    },
  },
  fonts: [
    {
      provider: fontProviders.local(),
      name: 'Schibsted Grotesk',
      cssVariable: '--font-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/schibsted-grotesk/files/schibsted-grotesk-latin-wght-normal.woff2',
            ],
            weight: '400 900',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'Commit Mono',
      cssVariable: '--font-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            src: [
              '@fontsource/commit-mono/files/commit-mono-latin-400-normal.woff2',
            ],
            weight: 400,
            style: 'normal',
          },
          {
            src: [
              '@fontsource/commit-mono/files/commit-mono-latin-700-normal.woff2',
            ],
            weight: 700,
            style: 'normal',
          },
        ],
      },
    },
  ],
});
