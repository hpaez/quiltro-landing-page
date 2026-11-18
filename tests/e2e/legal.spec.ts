import { expect, test } from '@playwright/test';

const PAGES = [
  {
    path: '/terminos',
    lang: 'es',
    title: 'Términos de servicio',
    other: '/en/terms',
  },
  {
    path: '/privacidad',
    lang: 'es',
    title: 'Política de privacidad',
    other: '/en/privacy',
  },
  {
    path: '/en/terms',
    lang: 'en',
    title: 'Terms of Service',
    other: '/terminos',
  },
  {
    path: '/en/privacy',
    lang: 'en',
    title: 'Privacy Policy',
    other: '/privacidad',
  },
];

test.describe('legal pages', () => {
  for (const legal of PAGES) {
    test(`[ERROR] ${legal.path} does not scroll sideways at 320 px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width: 320, height: 900 });
      await page.goto(legal.path);

      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );

      expect(overflow).toBe(0);
    });

    test(`[SUCCESS] ${legal.path} is in its language and links to the other one`, async ({
      page,
    }) => {
      await page.goto(legal.path);

      await expect(page.locator('html')).toHaveAttribute('lang', legal.lang);
      await expect(
        page.getByRole('heading', { level: 1, name: legal.title }),
      ).toBeVisible();
      await expect(
        page.locator(`link[rel="alternate"][href$="${legal.other}"]`),
      ).toHaveCount(1);
      await expect(page.locator(`main a[href="${legal.other}"]`)).toBeVisible();
      await expect(
        page.locator('a[href="mailto:contacto@hpaez.dev"]').first(),
      ).toBeVisible();
    });
  }

  test('[SUCCESS] the footer of the home page links to both documents', async ({
    page,
  }) => {
    await page.goto('/');
    const footer = page.getByRole('contentinfo');

    await footer.getByRole('link', { name: 'Términos de servicio' }).click();
    await expect(page).toHaveURL(/\/terminos$/);

    await page
      .getByRole('contentinfo')
      .getByRole('link', { name: 'Política de privacidad' })
      .click();
    await expect(page).toHaveURL(/\/privacidad$/);
    await expect(
      page
        .getByRole('contentinfo')
        .getByRole('link', { name: 'Política de privacidad' }),
    ).toHaveAttribute('aria-current', 'page');
  });
});
