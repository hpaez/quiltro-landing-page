/** Variables of Vite that decide which flags are on. */
export interface FlagsEnv {
  /** Whether the site runs in the dev server and not in a build. */
  DEV: boolean;
  /** Names of the flags to turn on, separated by commas. */
  FEATURE_FLAGS?: string;
}
