/** A change of a release, read from the title of a commit. */
export interface Change {
  /** Type of the commit (`feat`, `fix`, `chore`…), or `''` when the title has none. */
  type: string;
  /** What changed, with its scope and the number of its pull request. */
  text: string;
}

/** A group of changes of the release notes. */
export interface Section {
  /** Title of the group. */
  title: string;
  /** Types of commit that belong to it; without them, whatever no other group takes. */
  types?: readonly string[];
}

/** What the notes of a release are written from. */
export interface NotesInput {
  /** Messages of its commits, newest first. */
  messages: readonly string[];
  /** Whether the commands of the bot in Discord changed since the last release. */
  commandsChanged: boolean;
}

/** A release, as the GitHub API gives it. */
export interface Release {
  /** Tag of the release (`v2027.1.8`). */
  tag_name: string;
  /** Its notes. */
  body: string | null;
  /** Whether it is not published yet. */
  draft: boolean;
}
