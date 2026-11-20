import type { Catalog } from '../../i18n/types/i18n.types';

/** An external service the bot sends data to, and for which commands. */
export interface ExternalService {
  /** Key of its name and of what it receives in the catalogs (`legal.services.<id>`). */
  id: keyof Catalog['legal']['services'];
  /** Home page of the service. */
  url: string;
  /** Commands that use it, without the slash. */
  commands: string[];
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

/** Paths of the legal documents. */
export interface LegalPaths {
  /** Path of the terms of service. */
  terms: string;
  /** Path of the privacy policy. */
  privacy: string;
}
