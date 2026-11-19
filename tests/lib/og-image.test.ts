import { describe, expect, it } from 'vitest';
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  buildOgTree,
  renderOgImage,
} from '../../src/lib/og-image';
import type { OgChild } from '../../src/lib/types/og-image.types';

/**
 * Collects every text of a tree of the share image, in order.
 *
 * @param node - The tree, or a part of it.
 * @returns The texts.
 */
function texts(node: OgChild): string[] {
  if (typeof node === 'string') {
    return [node];
  }
  const { children } = node.props;

  if (children === undefined) {
    return [];
  }

  return (Array.isArray(children) ? children : [children]).flatMap(texts);
}

/**
 * Finds the pictures of a tree of the share image.
 *
 * @param node - The tree, or a part of it.
 * @returns The addresses of its pictures.
 */
function pictures(node: OgChild): string[] {
  if (typeof node === 'string') {
    return [];
  }
  const own = node.type === 'img' && node.props.src ? [node.props.src] : [];
  const { children } = node.props;
  const nested =
    children === undefined
      ? []
      : (Array.isArray(children) ? children : [children]).flatMap(pictures);

  return [...own, ...nested];
}

describe('buildOgTree', () => {
  it('[ERROR] still writes the line about the commands with none', () => {
    expect(texts(buildOgTree({ commandCount: 0 })).join(' ')).toContain(
      '0 comandos',
    );
  });

  it('[SUCCESS] names the bot and says how many commands it has', () => {
    const all = texts(buildOgTree({ commandCount: 28 }));

    expect(all).toContain('quiltro');
    expect(all.join(' ')).toContain('28 comandos, con respuestas en español.');
  });

  it('[SUCCESS] draws the isotype from an inline SVG', () => {
    const [mark] = pictures(buildOgTree({ commandCount: 28 }));

    expect(mark).toMatch(/^data:image\/svg\+xml;base64,/);
    expect(
      Buffer.from(mark?.split(',')[1] ?? '', 'base64').toString(),
    ).toContain('<svg');
  });
});

describe('renderOgImage', () => {
  it('[SUCCESS] draws a PNG of 1200 × 630', async () => {
    const png = await renderOgImage({ commandCount: 28 });
    const view = new DataView(png.buffer);

    expect([...png.slice(0, 8)]).toEqual([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    ]);
    expect(view.getUint32(16)).toBe(OG_IMAGE_WIDTH);
    expect(view.getUint32(20)).toBe(OG_IMAGE_HEIGHT);
  });
});
