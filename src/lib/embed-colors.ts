import type { EmbedExample } from './types/examples.types';

const ENTRY_ID = /^[a-z0-9-]+$/;
const HEX_COLOR = /^#[0-9a-f]{6}$/i;

/**
 * Writes the stylesheet with the color of each example embed. The colors live in a file of
 * their own instead of `style` attributes so the Content Security Policy can forbid inline
 * styles.
 *
 * @param examples - The example replies.
 * @returns The CSS, one rule per example, keyed by `data-embed`.
 * @throws Error when an entry ID or a color could break out of its CSS rule.
 */
export function buildEmbedColorsCss(examples: EmbedExample[]): string {
  return examples
    .map(example => {
      if (!ENTRY_ID.test(example.entryId)) {
        throw new Error(
          `The entry ID "${example.entryId}" is not safe to use in a CSS selector`,
        );
      }
      if (!HEX_COLOR.test(example.color)) {
        throw new Error(
          `The color "${example.color}" of ${example.entryId} is not a six-digit hex color`,
        );
      }

      return `.embed[data-embed="${example.entryId}"] { --embed-color: ${example.color}; }`;
    })
    .join('\n')
    .concat('\n');
}
