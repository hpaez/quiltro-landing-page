import { expect, test } from '@playwright/test';

test.describe('home page', () => {
  test('[ERROR] says nothing matches and comes back with Escape', async ({
    page,
  }) => {
    await page.goto('/');
    const input = page.getByLabel('Find a command');

    await input.fill('karaoke');
    await expect(
      page.getByText('No command matches “karaoke”. Try another word.'),
    ).toBeVisible();

    await input.press('Escape');
    await expect(input).toHaveValue('');
    await expect(page.locator('#commands [data-entry]:visible')).toHaveCount(
      52,
    );
  });

  test('[SUCCESS] links the buttons to the install pages of Discord', async ({
    page,
  }) => {
    await page.goto('/');
    const hero = page.locator('.hero');

    const server = new URL(
      (await hero
        .getByRole('link', { name: 'Add to Discord' })
        .getAttribute('href')) ?? '',
    );
    const apps = new URL(
      (await hero
        .getByRole('link', { name: 'Add to my apps' })
        .getAttribute('href')) ?? '',
    );

    expect(server.hostname).toBe('discord.com');
    expect(server.searchParams.get('scope')).toBe('bot applications.commands');
    expect(server.searchParams.get('permissions')).toBe('274881072128');
    expect(apps.searchParams.get('integration_type')).toBe('1');
  });

  test('[SUCCESS] filters the commands as the user types', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Find a command').fill('gas station');

    await expect(page.locator('#commands [data-entry]:visible')).toHaveCount(1);
    await expect(page.locator('#fuel')).toBeVisible();
    await expect(page.getByText('1 result', { exact: true })).toBeVisible();
  });
});

test.describe('theme', () => {
  test.describe('with the system in dark mode', () => {
    test.use({ colorScheme: 'dark' });

    test('[SUCCESS] opens dark and says so on the button', async ({ page }) => {
      await page.goto('/');

      await expect(page.locator('body')).toHaveCSS(
        'background-color',
        'rgb(20, 23, 26)',
      );
      await expect(
        page.getByRole('button', { name: 'Dark theme' }),
      ).toHaveAttribute('aria-pressed', 'true');
    });
  });

  test.describe('with the system in light mode', () => {
    test.use({ colorScheme: 'light' });

    test('[SUCCESS] switches to dark and keeps it on the next visit', async ({
      page,
    }) => {
      await page.goto('/');
      await expect(page.locator('body')).toHaveCSS(
        'background-color',
        'rgb(238, 241, 244)',
      );

      await page.getByRole('button', { name: 'Dark theme' }).click();
      await expect(page.locator('body')).toHaveCSS(
        'background-color',
        'rgb(20, 23, 26)',
      );

      await page.goto('/privacy-policy');
      await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    });
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('[ERROR] hides the controls that cannot work', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByLabel('Find a command')).toBeHidden();
    await expect(page.getByRole('button', { name: 'Dark theme' })).toBeHidden();
  });

  test('[SUCCESS] still shows the replies, the whole list and the install button', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.getByText('Now playing')).toBeVisible();
    await expect(page.getByText('Sonando ahora')).toBeHidden();
    await expect(page.locator('#commands [data-entry]')).toHaveCount(52);
    await expect(
      page.locator('.hero').getByRole('link', { name: 'Add to Discord' }),
    ).toBeVisible();
  });
});
