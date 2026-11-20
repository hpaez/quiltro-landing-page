import { expect, test } from '@playwright/test';

const DOCUMENTS = [
  {
    path: '/terms-of-service',
    es: 'Términos de servicio',
    en: 'Terms of Service',
  },
  {
    path: '/privacy-policy',
    es: 'Política de privacidad',
    en: 'Privacy Policy',
  },
];

for (const document of DOCUMENTS) {
  test.describe(`${document.path} with a browser in Chilean Spanish`, () => {
    test.use({ locale: 'es-CL' });

    test(`[ERROR] does not scroll sideways at 320 px`, async ({ page }) => {
      await page.setViewportSize({ width: 320, height: 900 });
      await page.goto(document.path);

      const overflow = await page.evaluate(
        () =>
          window.document.documentElement.scrollWidth -
          window.document.documentElement.clientWidth,
      );

      expect(overflow).toBe(0);
    });

    test('[SUCCESS] opens in Latin American Spanish', async ({ page }) => {
      await page.goto(document.path);

      await expect(page.locator('html')).toHaveAttribute('lang', 'es-419');
      await expect(page).toHaveTitle(`${document.es} · Quiltro`);
      await expect(
        page.getByRole('heading', { level: 1, name: document.es }),
      ).toBeVisible();
      await expect(
        page.getByRole('heading', { level: 1, name: document.en }),
      ).toBeHidden();
      await expect(
        page.getByRole('button', { name: 'LATAM', exact: true }),
      ).toHaveAttribute('aria-pressed', 'true');
    });

    test('[SUCCESS] switches to English without leaving the page, and remembers it', async ({
      page,
    }) => {
      await page.goto(document.path);

      await page.getByRole('button', { name: 'EN', exact: true }).click();

      await expect(page).toHaveURL(new RegExp(`${document.path}$`));
      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(page).toHaveTitle(`${document.en} · Quiltro`);
      await expect(
        page.getByRole('heading', { level: 1, name: document.en }),
      ).toBeVisible();
      await expect(
        page.getByRole('navigation', { name: 'Legal documents' }),
      ).toBeVisible();

      await page.reload();

      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    });
  });

  test.describe(`${document.path} with a browser in Spanish of Spain`, () => {
    test.use({ locale: 'es-ES' });

    test('[SUCCESS] opens in Spanish of Spain, with the Spanish document', async ({
      page,
    }) => {
      await page.goto(document.path);

      await expect(page.locator('html')).toHaveAttribute('lang', 'es-ES');
      await expect(page).toHaveTitle(`${document.es} · Quiltro`);
      await expect(
        page.getByRole('heading', { level: 1, name: document.es }),
      ).toBeVisible();
      await expect(
        page.getByRole('button', { name: 'ES', exact: true }),
      ).toHaveAttribute('aria-pressed', 'true');
    });
  });

  test.describe(`${document.path} with a browser in another language`, () => {
    test.use({ locale: 'fr-FR' });

    test('[SUCCESS] opens in English', async ({ page }) => {
      await page.goto(document.path);

      await expect(page.locator('html')).toHaveAttribute('lang', 'en');
      await expect(
        page.getByRole('heading', { level: 1, name: document.en }),
      ).toBeVisible();
      await expect(
        page.locator('a[href="mailto:contacto@hpaez.dev"]:visible').first(),
      ).toBeVisible();
    });
  });
}

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false, locale: 'es-CL' });

  test('[ERROR] shows the documents in English and hides the switch', async ({
    page,
  }) => {
    await page.goto('/privacy-policy');

    await expect(
      page.getByRole('heading', { level: 1, name: 'Privacy Policy' }),
    ).toBeVisible();
    await expect(
      page.getByRole('button', { name: 'EN', exact: true }),
    ).toBeHidden();
  });
});

test('[SUCCESS] the footer of the home page links to both documents', async ({
  page,
}) => {
  await page.goto('/');
  const footer = page.getByRole('contentinfo');

  await footer.getByRole('link', { name: 'Terms of Service' }).click();
  await expect(page).toHaveURL(/\/terms-of-service$/);

  await page
    .getByRole('contentinfo')
    .getByRole('link', { name: 'Privacy Policy' })
    .first()
    .click();
  await expect(page).toHaveURL(/\/privacy-policy$/);
  await expect(
    page.getByRole('contentinfo').locator('a[aria-current="page"]'),
  ).toHaveAttribute('href', '/privacy-policy');
});
