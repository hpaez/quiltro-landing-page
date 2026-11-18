import { describe, expect, it } from 'vitest';
import {
  OG_IMAGE_HEIGHT,
  OG_IMAGE_WIDTH,
  buildOgTree,
  renderOgImage,
} from '../../src/lib/og-image';
import type { OgChild } from '../../src/lib/types/og-image.types';

const content = {
  commandCount: 29,
  usages: [
    '/music play <query>',
    '/weather <search>',
    '/rates [amount] [from] [to]',
  ],
};

/** Collects every text of a tree of the share image, in order. */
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

describe('buildOgTree', () => {
  it('[ERROR] still draws the image with an empty palette', () => {
    const tree = buildOgTree({ commandCount: 0, usages: [] });

    expect(texts(tree)).toContain('busca un comando');
    expect(texts(tree).some(text => text.startsWith('/music'))).toBe(false);
  });

  it('[SUCCESS] says how many commands the bot has', () => {
    expect(texts(buildOgTree(content))).toContain(
      '29 comandos de música, juegos, datos de Chile y utilidades, con respuestas en español.',
    );
  });

  it('[SUCCESS] lists the usages in order after the search box', () => {
    const all = texts(buildOgTree(content));

    expect(all.slice(all.indexOf('busca un comando') + 1)).toEqual(
      content.usages,
    );
  });
});

describe('renderOgImage', () => {
  it('[SUCCESS] draws a PNG of 1200 × 630', async () => {
    const png = await renderOgImage(content);
    const view = new DataView(png.buffer);

    expect([...png.slice(0, 8)]).toEqual([
      0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a,
    ]);
    expect(view.getUint32(16)).toBe(OG_IMAGE_WIDTH);
    expect(view.getUint32(20)).toBe(OG_IMAGE_HEIGHT);
  });
});
