import AxeBuilder from '@axe-core/playwright';
import type { Page } from '@playwright/test';
import { expect, test } from '@playwright/test';

const WCAG_TAGS = ['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'];

/**
 * Runs axe on the page as it is now.
 *
 * @param page - The page to check.
 * @returns The violations, with only what helps fix them.
 */
async function violations(page: Page) {
  const results = await new AxeBuilder({ page }).withTags(WCAG_TAGS).analyze();

  return results.violations.map(violation => ({
    id: violation.id,
    impact: violation.impact,
    targets: violation.nodes.map(node => node.target.join(' ')),
  }));
}

test.describe('accessibility', () => {
  test('[ERROR] the 404 page has no WCAG violations', async ({ page }) => {
    await page.goto('/404');

    expect(await violations(page)).toEqual([]);
  });

  test('[ERROR] the command list has no WCAG violations when nothing matches', async ({
    page,
  }) => {
    await page.goto('/');
    await page.getByLabel('Find a command').fill('karaoke');

    expect(await violations(page)).toEqual([]);
  });

  for (const path of ['/terms-of-service', '/privacy-policy']) {
    for (const locale of ['es-CL', 'es-ES', 'en-US']) {
      test.describe(`${path} in ${locale}`, () => {
        test.use({ locale });

        test(`[SUCCESS] has no WCAG violations`, async ({ page }) => {
          await page.goto(path);

          expect(await violations(page)).toEqual([]);
        });
      });
    }
  }

  for (const colorScheme of ['light', 'dark'] as const) {
    for (const locale of ['es-CL', 'es-ES', 'en-US']) {
      test.describe(`the home page in ${locale}, ${colorScheme} theme`, () => {
        test.use({ colorScheme, locale });

        test('[SUCCESS] has no WCAG violations, with the list filtered, the arguments and a question open', async ({
          page,
        }) => {
          await page.goto('/');
          await page.locator('#list-input').fill('chile');
          await page.locator('#rates summary').click();
          await page.locator('#faq summary').first().click();

          expect(await violations(page)).toEqual([]);
        });
      });
    }
  }
});
