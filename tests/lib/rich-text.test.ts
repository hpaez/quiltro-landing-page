import { describe, expect, it } from 'vitest';
import { parseBold } from '../../src/lib/rich-text';

describe('parseBold', () => {
  it('[ERROR] keeps an unclosed marker as text', () => {
    expect(parseBold('**$39.721')).toEqual([
      { text: '**$39.721', bold: false },
    ]);
  });

  it('[ERROR] returns nothing for an empty line', () => {
    expect(parseBold('')).toEqual([]);
  });

  it('[SUCCESS] returns a line without markers as one plain piece', () => {
    expect(parseBold('al 18-11-2026')).toEqual([
      { text: 'al 18-11-2026', bold: false },
    ]);
  });

  it('[SUCCESS] splits plain and bold pieces in order', () => {
    expect(parseBold('El tiempo en **Santiago** está **despejado**.')).toEqual([
      { text: 'El tiempo en ', bold: false },
      { text: 'Santiago', bold: true },
      { text: ' está ', bold: false },
      { text: 'despejado', bold: true },
      { text: '.', bold: false },
    ]);
  });

  it('[SUCCESS] handles a line that is all bold', () => {
    expect(parseBold('**$951,30**')).toEqual([{ text: '$951,30', bold: true }]);
  });
});
