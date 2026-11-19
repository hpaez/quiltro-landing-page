import { describe, expect, it } from 'vitest';
import { toPublicPath } from '../../src/lib/public-path';

describe('toPublicPath', () => {
  it('[ERROR] keeps a path that is already public', () => {
    expect(toPublicPath('/en/terms')).toBe('/en/terms');
  });

  it('[ERROR] does not strip "html" when it is part of a name', () => {
    expect(toPublicPath('/xhtml')).toBe('/xhtml');
  });

  it('[SUCCESS] drops the .html of a page', () => {
    expect(toPublicPath('/terminos.html')).toBe('/terminos');
    expect(toPublicPath('/en/privacy.html')).toBe('/en/privacy');
  });

  it('[SUCCESS] turns an index page into its folder', () => {
    expect(toPublicPath('/index.html')).toBe('/');
    expect(toPublicPath('/en/index.html')).toBe('/en/');
    expect(toPublicPath('')).toBe('/');
  });
});
