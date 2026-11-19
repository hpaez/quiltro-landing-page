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

  test('[ERROR] the palette has no WCAG violations while searching with no results', async ({
    page,
  }) => {
    await page.goto('/');
    await page
      .getByRole('combobox', { name: 'Buscar un comando' })
      .fill('karaoke');

    expect(await violations(page)).toEqual([]);
  });

  for (const path of ['/terms-of-service', '/privacy-policy']) {
    for (const locale of ['es-CL', 'en-US']) {
      test.describe(`${path} in ${locale}`, () => {
        test.use({ locale });

        test(`[SUCCESS] has no WCAG violations`, async ({ page }) => {
          await page.goto(path);

          expect(await violations(page)).toEqual([]);
        });
      });
    }
  }

  test('[SUCCESS] the home page has no WCAG violations', async ({ page }) => {
    await page.goto('/');

    expect(await violations(page)).toEqual([]);
  });

  test('[SUCCESS] the home page has no WCAG violations with an entry without example, the list filtered and the arguments open', async ({
    page,
  }) => {
    await page.goto('/');
    await page
      .getByRole('combobox', { name: 'Buscar un comando' })
      .fill('card bank');
    await page.getByLabel('Filtrar la lista').fill('chile');
    await page.locator('#rates summary').click();

    expect(await violations(page)).toEqual([]);
  });
});
