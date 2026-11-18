import type { LocalizedText } from './locale.types';

/** An external service the bot sends data to, and for which commands. */
export interface ExternalService {
  /** Name of the service. */
  name: string;
  /** Home page of the service. */
  url: string;
  /** Commands that use it, without the slash. */
  commands: string[];
  /** What the service receives, in each language. */
  receives: LocalizedText;
}

/** Facts the legal pages share. */
export interface LegalInfo {
  /** Person responsible for the bot. */
  operator: string;
  /** Address for questions and data requests. */
  contactEmail: string;
  /** Date of the last change to the pages (`YYYY-MM-DD`). */
  lastUpdated: string;
  /** Commands that send nothing typed by the user to an external service. */
  localCommands: string[];
}
