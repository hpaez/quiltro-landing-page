import { describe, expect, it } from 'vitest';
import { isFeatureEnabled } from '../../src/lib/feature-flags';

describe('isFeatureEnabled', () => {
  it('[ERROR] is off when the variable is missing or lists others', () => {
    expect(isFeatureEnabled('status', { DEV: true })).toBe(false);
    expect(
      isFeatureEnabled('status', { DEV: true, FEATURE_FLAGS: 'status-page' }),
    ).toBe(false);
  });

  it('[ERROR] is off in a build even when the variable lists it', () => {
    expect(
      isFeatureEnabled('status', { DEV: false, FEATURE_FLAGS: 'status' }),
    ).toBe(false);
  });

  it('[SUCCESS] is on in the dev server when the variable lists it', () => {
    expect(
      isFeatureEnabled('status', { DEV: true, FEATURE_FLAGS: 'demo, status' }),
    ).toBe(true);
  });
});
