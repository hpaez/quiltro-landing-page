import { readFile } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { Resvg } from '@resvg/resvg-js';
import type { ReactNode } from 'react';
import satori from 'satori';
import type {
  OgChild,
  OgElement,
  OgFont,
  OgImageContent,
  OgStyle,
} from './types/og-image.types';

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const COLORS = {
  fog: '#e9edf0',
  graphite: '#18232c',
  graphiteRaised: '#223241',
  graphiteLine: '#2e4052',
  lapis: '#1f45a6',
  lapisLight: '#8ea8f2',
  slate: '#4a5866',
  mist: '#a3b1be',
};

const FONT_WEIGHTS: OgFont['weight'][] = [400, 500, 800];

const require = createRequire(import.meta.url);

/**
 * Reads the font files the image is drawn with. Satori cannot read `.woff2`, so it uses the
 * static Fontsource package of Schibsted Grotesk instead of the variable one the site serves.
 * Commit Mono is left out: its `ltag` table breaks the font parser of Satori.
 *
 * @returns The fonts, ready for Satori.
 */
async function loadFonts(): Promise<OgFont[]> {
  return Promise.all(
    FONT_WEIGHTS.map(async weight => ({
      name: 'Schibsted Grotesk',
      weight,
      style: 'normal' as const,
      data: await readFile(
        require.resolve(
          `@fontsource/schibsted-grotesk/files/schibsted-grotesk-latin-${weight}-normal.woff`,
        ),
      ),
    })),
  );
}

/**
 * Shorthand to build an element of the image.
 *
 * @param style - Its inline styles.
 * @param children - Its content.
 * @returns The element.
 */
function element(style: OgStyle, children?: OgChild | OgChild[]): OgElement {
  return {
    type: 'div',
    props: children === undefined ? { style } : { style, children },
  };
}

/**
 * Lays out the share image: the wordmark, the headline and a palette like the one of the
 * hero, with the usages of the content.
 *
 * @param content - The number of commands and the usages to list.
 * @returns The tree of elements Satori draws.
 */
export function buildOgTree(content: OgImageContent): OgElement {
  const rows = content.usages.map((usage, index) =>
    element(
      {
        display: 'flex',
        padding: '14px 18px',
        borderRadius: 8,
        fontSize: 24,
        overflow: 'hidden',
        whiteSpace: 'nowrap',
        textOverflow: 'ellipsis',
        color: index === 0 ? COLORS.fog : COLORS.mist,
        backgroundColor: index === 0 ? COLORS.graphiteRaised : COLORS.graphite,
        borderLeft: `3px solid ${index === 0 ? COLORS.lapisLight : COLORS.graphite}`,
      },
      usage,
    ),
  );

  return element(
    {
      display: 'flex',
      width: '100%',
      height: '100%',
      padding: 72,
      gap: 56,
      backgroundColor: COLORS.fog,
      fontFamily: 'Schibsted Grotesk',
    },
    [
      element(
        {
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          width: 600,
          height: OG_IMAGE_HEIGHT - 144,
          flexShrink: 0,
        },
        [
          element({ display: 'flex', fontSize: 36, fontWeight: 800 }, [
            element({ color: COLORS.lapis }, '/'),
            element({ color: COLORS.graphite }, 'jarvis'),
          ]),
          element({ display: 'flex', flexDirection: 'column' }, [
            element(
              {
                fontSize: 88,
                fontWeight: 800,
                lineHeight: 1,
                letterSpacing: -2,
                color: COLORS.graphite,
              },
              'El bot del servidor.',
            ),
            element(
              {
                marginTop: 24,
                fontSize: 28,
                lineHeight: 1.35,
                color: COLORS.slate,
              },
              `${content.commandCount} comandos de música, juegos, datos de Chile y utilidades, con respuestas en español.`,
            ),
          ]),
        ],
      ),
      element(
        {
          display: 'flex',
          flexDirection: 'column',
          width: 400,
          flexShrink: 0,
          alignSelf: 'center',
          padding: 20,
          borderRadius: 16,
          backgroundColor: COLORS.graphite,
          fontWeight: 500,
        },
        [
          element(
            {
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              padding: '6px 10px 20px',
              marginBottom: 12,
              borderBottom: `1px solid ${COLORS.graphiteLine}`,
              fontSize: 28,
            },
            [
              element({ color: COLORS.lapisLight, fontWeight: 800 }, '/'),
              element({ color: COLORS.mist }, 'busca un comando'),
            ],
          ),
          ...rows,
        ],
      ),
    ],
  );
}

/**
 * Draws the share image of the site (Open Graph).
 *
 * @param content - The number of commands and the usages to list.
 * @returns The PNG file.
 */
export async function renderOgImage(
  content: OgImageContent,
): Promise<Uint8Array<ArrayBuffer>> {
  const svg = await satori(buildOgTree(content) as unknown as ReactNode, {
    width: OG_IMAGE_WIDTH,
    height: OG_IMAGE_HEIGHT,
    fonts: await loadFonts(),
  });
  const png = new Resvg(svg, {
    fitTo: { mode: 'width', value: OG_IMAGE_WIDTH },
  })
    .render()
    .asPng();

  return new Uint8Array(png);
}
