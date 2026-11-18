/** A field of an example embed. */
export interface EmbedField {
  /** Name of the field, with the emoji the bot uses. */
  name: string;
  /** Lines of the value; `**text**` is shown in bold. */
  value: string[];
  /** Whether the field sits next to the others in a row instead of taking the whole width. */
  inline?: boolean;
}

/** A reply of the bot, with made-up data, to show what a command answers. */
export interface EmbedExample {
  /** Catalog entry the example belongs to (`music-play`). */
  entryId: string;
  /** What the user typed (`/weather Santiago`). */
  invocation: string;
  /** Color of the strip on the left, the one the bot sets on the embed (`#5865f2`). */
  color: string;
  /** Small line above the title, usually the data source. */
  author?: string;
  /** Title of the embed. */
  title?: string;
  /** Lines of the text under the title; `**text**` is shown in bold. */
  description?: string[];
  /** Fields of the embed. */
  fields: EmbedField[];
  /** Small line at the bottom, usually where the data comes from. */
  footer?: string;
}

/** A piece of a line of text, bold or not. */
export interface TextSegment {
  /** The text of the piece. */
  text: string;
  /** Whether it is shown in bold. */
  bold: boolean;
}
