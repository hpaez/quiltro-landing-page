import type { FlagsEnv } from './types/feature-flags.types';

/**
 * Tells whether an unfinished part of the site is on. Flags only work in the dev
 * server, so no build ever includes what they hide.
 *
 * @param name - Name of the flag.
 * @param env - The variables of Vite; tests replace them.
 * @returns `true` in the dev server, when `FEATURE_FLAGS` lists the flag.
 */
export function isFeatureEnabled(
  name: string,
  env: FlagsEnv = import.meta.env,
): boolean {
  return (
    env.DEV &&
    (env.FEATURE_FLAGS ?? '').split(',').some(flag => flag.trim() === name)
  );
}
