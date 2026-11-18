import type { TextSegment } from './types/examples.types';

/**
 * Splits a line into plain and bold pieces, the bold ones written as `**text**`
 * like in Discord. An unclosed `**` stays as text.
 *
 * @param line - The line to split.
 * @returns The pieces, in order, without empty ones.
 */
export function parseBold(line: string): TextSegment[] {
  const segments: TextSegment[] = [];
  const pattern = /\*\*(.+?)\*\*/g;
  let last = 0;

  for (const match of line.matchAll(pattern)) {
    if (match.index > last) {
      segments.push({ text: line.slice(last, match.index), bold: false });
    }
    segments.push({ text: match[0].slice(2, -2), bold: true });
    last = match.index + match[0].length;
  }

  if (last < line.length) {
    segments.push({ text: line.slice(last), bold: false });
  }

  return segments;
}
