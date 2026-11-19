import { defineConfig, fontProviders } from 'astro/config';

export default defineConfig({
  site: 'https://quiltro.hpaez.dev',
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
      name: 'Bricolage Grotesque',
      cssVariable: '--font-sans',
      fallbacks: ['system-ui', 'sans-serif'],
      options: {
        variants: [
          {
            src: [
              '@fontsource-variable/bricolage-grotesque/files/bricolage-grotesque-latin-wght-normal.woff2',
            ],
            weight: '200 800',
            style: 'normal',
          },
        ],
      },
    },
    {
      provider: fontProviders.local(),
      name: 'JetBrains Mono',
      cssVariable: '--font-mono',
      fallbacks: ['ui-monospace', 'monospace'],
      options: {
        variants: [
          {
            src: [
              '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-400-normal.woff2',
            ],
            weight: 400,
            style: 'normal',
          },
          {
            src: [
              '@fontsource/jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff2',
            ],
            weight: 500,
            style: 'normal',
          },
        ],
      },
    },
  ],
});
