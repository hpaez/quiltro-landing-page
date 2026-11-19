import type { LocalizedText } from './locale.types';

/** A feature of the bot, with the reply that shows it. */
export interface Feature {
  /** Anchor of the feature on the page (`feature-music`). */
  id: string;
  /** Heading of the feature. */
  title: LocalizedText;
  /** What the feature does. */
  text: LocalizedText;
  /** Commands to show under the text, without the slash (`music play`). */
  commands: string[];
  /** ID of the example reply that shows the feature (`music-play`). */
  exampleId: string;
}

/** A frequent question and its answer. */
export interface Question {
  /** The question. */
  question: LocalizedText;
  /** The answer. */
  answer: LocalizedText;
}

/** Texts of the home page. */
export interface HomeText {
  /** Title of the page in the browser tab. */
  pageTitle: LocalizedText;
  /** Headline of the hero. */
  headline: LocalizedText;
  /** Paragraph under the headline; `{count}` is replaced by the number of commands. */
  lede: LocalizedText;
  /** Small print under the buttons of the hero. */
  heroNote: LocalizedText;
  /** Heading of the features. */
  featuresTitle: LocalizedText;
  /** Heading of the frequent questions. */
  faqTitle: LocalizedText;
  /** Text of the closing band. */
  closing: LocalizedText;
  /** Label of the example conversation: who typed the command and what it is. */
  usedCommand: LocalizedText;
  /** Note that the replies of the bot are in Spanish. */
  repliesNote: LocalizedText;
}
