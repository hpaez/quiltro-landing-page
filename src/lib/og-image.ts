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
import { t } from '../i18n/i18n';
import { DEFAULT_LOCALE } from '../i18n/locales';

export const OG_IMAGE_WIDTH = 1200;
export const OG_IMAGE_HEIGHT = 630;

const COLORS = {
  ink: '#1e2328',
  inkRaised: '#2a3037',
  bone: '#eef1f4',
  muted: '#a7b0ba',
  caramel: '#c98a2e',
  caramelLight: '#e0a04a',
};

const FONT_WEIGHTS: OgFont['weight'][] = [500, 800];

const MARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="6 5 100 100"><path d="M20 48 Q20 26 42 24 Q58 23 62 38 L84 42 Q92 44 92 52 Q92 62 82 62 L58 64 Q50 66 48 74 L46 86 L24 86 Q20 70 20 48 Z" fill="${COLORS.bone}"/><line x1="42" y1="30" x2="30" y2="62" stroke="${COLORS.caramelLight}" stroke-width="13" stroke-linecap="round"/><circle cx="54" cy="40" r="3.6" fill="${COLORS.ink}"/><circle cx="89" cy="47" r="4.2" fill="${COLORS.caramelLight}"/></svg>`;

const require = createRequire(import.meta.url);

/**
 * Reads the font files the image is drawn with. Satori cannot read `.woff2`, so it uses the
 * static Fontsource package of Bricolage Grotesque instead of the variable one the site serves.
 *
 * @returns The fonts, ready for Satori.
 */
async function loadFonts(): Promise<OgFont[]> {
  return Promise.all(
    FONT_WEIGHTS.map(async weight => ({
      name: 'Bricolage Grotesque',
      weight,
      style: 'normal' as const,
      data: await readFile(
        require.resolve(
          `@fontsource/bricolage-grotesque/files/bricolage-grotesque-latin-${weight}-normal.woff`,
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
 * Lays out the share image like the banner of the bot in Discord: the dog and the name on
 * the dark ground, what the bot does, and the caramel slash on the right.
 *
 * @param content - The number of commands.
 * @returns The tree of elements Satori draws.
 */
export function buildOgTree(content: OgImageContent): OgElement {
  const mark: OgElement = {
    type: 'img',
    props: {
      src: `data:image/svg+xml;base64,${Buffer.from(MARK_SVG).toString('base64')}`,
      width: 150,
      height: 150,
    },
  };

  return element(
    {
      display: 'flex',
      position: 'relative',
      width: '100%',
      height: '100%',
      padding: '0 96px',
      alignItems: 'center',
      overflow: 'hidden',
      backgroundColor: COLORS.ink,
      fontFamily: 'Bricolage Grotesque',
    },
    [
      element({
        position: 'absolute',
        right: 40,
        top: -120,
        width: 40,
        height: 900,
        borderRadius: 20,
        backgroundColor: COLORS.inkRaised,
        transform: 'rotate(22deg)',
      }),
      element({
        position: 'absolute',
        right: -120,
        top: -140,
        width: 130,
        height: 900,
        borderRadius: 65,
        backgroundColor: COLORS.caramel,
        transform: 'rotate(22deg)',
      }),
      element({ display: 'flex', flexDirection: 'column', gap: 28 }, [
        element({ display: 'flex', alignItems: 'center', gap: 24 }, [
          mark,
          element(
            {
              fontSize: 140,
              fontWeight: 800,
              letterSpacing: -5,
              lineHeight: 1,
              color: COLORS.bone,
            },
            'quiltro',
          ),
        ]),
        element(
          { fontSize: 38, fontWeight: 500, color: COLORS.muted, maxWidth: 820 },
          t({
            id: 'og.tagline',
            params: { count: content.commandCount },
            locale: DEFAULT_LOCALE,
          }),
        ),
      ]),
    ],
  );
}

/**
 * Draws the share image of the site (Open Graph).
 *
 * @param content - The number of commands.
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
