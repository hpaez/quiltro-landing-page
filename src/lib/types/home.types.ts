import type { MessageKey } from '../../i18n/types/i18n.types';

/** A feature of the bot, with the reply that shows it. */
export interface Feature {
  /** Anchor of the feature on the page (`feature-music`). */
  id: string;
  /** Key of the heading of the feature. */
  title: MessageKey;
  /** Key of what the feature does. */
  text: MessageKey;
  /** Commands to show under the text, without the slash (`music play`). */
  commands: string[];
  /** ID of the example reply that shows the feature (`music-play`). */
  exampleId: string;
}

/** A frequent question and its answer. */
export interface Question {
  /** Key of the question. */
  question: MessageKey;
  /** Key of the answer. */
  answer: MessageKey;
}
