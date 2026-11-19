import { expect, test } from '@playwright/test';

const WIDTHS = [320, 375, 768, 1024, 1440];

test.describe('layout', () => {
  for (const width of WIDTHS) {
    test(`[ERROR] does not scroll sideways at ${width} px`, async ({
      page,
    }) => {
      await page.setViewportSize({ width, height: 900 });
      await page.goto('/');

      const overflow = await page.evaluate(
        () =>
          document.documentElement.scrollWidth -
          document.documentElement.clientWidth,
      );

      expect(overflow).toBe(0);
    });
  }

  test('[ERROR] answers an unknown address with the 404 page and status', async ({
    page,
  }) => {
    const response = await page.goto('/no-existe');

    expect(response?.status()).toBe(404);
    await expect(
      page.getByRole('heading', { name: 'Esta página no existe.' }),
    ).toBeVisible();
  });

  test('[SUCCESS] skips to the content from the keyboard', async ({ page }) => {
    await page.goto('/');
    await page.keyboard.press('Tab');

    const skip = page.getByRole('link', { name: 'Saltar al contenido' });
    await expect(skip).toBeFocused();
    await skip.press('Enter');

    await expect(page.locator('main')).toBeFocused();
  });

  test('[SUCCESS] jumps to a category and to a subcommand', async ({
    page,
  }) => {
    await page.goto('/');

    await page.getByRole('link', { name: /^Chile/ }).click();
    await expect(page).toHaveURL(/#category-chile$/);
    await expect(
      page.getByRole('heading', { name: /^Chile/ }),
    ).toBeInViewport();

    await page.goto('/#music-play');
    await expect(page.locator('#music-play')).toBeInViewport();
  });

  test('[SUCCESS] serves the share image the page points to', async ({
    page,
    request,
  }) => {
    await page.goto('/');
    const url = await page
      .locator('meta[property="og:image"]')
      .getAttribute('content');

    expect(url).toBe('https://jarvis.hpaez.dev/og.png');

    const response = await request.get('/og.png');

    expect(response.headers()['content-type']).toContain('image/png');
    expect((await response.body()).subarray(1, 4).toString()).toBe('PNG');
  });
});
