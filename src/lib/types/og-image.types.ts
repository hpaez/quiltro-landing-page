/** Inline styles of an element of the share image, as Satori reads them. */
export type OgStyle = Record<string, string | number>;

/** Props of an element of the share image. */
export interface OgElementProps {
  /** Inline styles; Satori only supports flexbox layouts. */
  style?: OgStyle;
  /** Content of the element. */
  children?: OgChild | OgChild[];
  /** Address of the picture, for an `img`. */
  src?: string;
  /** Width of the picture, for an `img`. */
  width?: number;
  /** Height of the picture, for an `img`. */
  height?: number;
}

/** An element of the share image, in the object form Satori takes instead of JSX. */
export interface OgElement {
  /** HTML tag. */
  type: string;
  /** Styles and content. */
  props: OgElementProps;
}

/** A child of an element of the share image: another element or text. */
export type OgChild = OgElement | string;

/** What the share image shows. */
export interface OgImageContent {
  /** How many commands the bot has. */
  commandCount: number;
}

/** A font file Satori draws the text with. */
export interface OgFont {
  /** Family name the styles refer to. */
  name: string;
  /** Contents of the `.woff` file. */
  data: Buffer;
  /** Weight of the file. */
  weight: 500 | 800;
  /** Style of the file. */
  style: 'normal';
}
