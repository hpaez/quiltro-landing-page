import { expect, test } from '@playwright/test';

test.describe('command palette', () => {
  test('[ERROR] says nothing matches and comes back with Escape', async ({
    page,
  }) => {
    await page.goto('/');
    const input = page.getByRole('combobox', { name: 'Buscar un comando' });

    await input.fill('karaoke');
    await expect(
      page.getByText('Ningún comando coincide con «karaoke»'),
    ).toBeVisible();
    await expect(page.getByRole('option')).toHaveCount(0);

    await input.press('Escape');
    await expect(input).toHaveValue('');
    await expect(page.getByRole('option', { selected: true })).toContainText(
      '/music play',
    );
  });

  test('[SUCCESS] filters as the user types and shows the example of the active entry', async ({
    page,
  }) => {
    await page.goto('/');
    const input = page.getByRole('combobox', { name: 'Buscar un comando' });

    await input.fill('/weather');

    await expect(page.getByRole('option', { selected: true })).toContainText(
      '/weather',
    );
    await expect(page.getByText('/weather Santiago')).toBeVisible();
    await expect(input).toHaveAttribute(
      'aria-activedescendant',
      'palette-option-weather',
    );
  });

  test('[SUCCESS] moves with the keyboard and explains entries without an example', async ({
    page,
  }) => {
    await page.goto('/');
    const input = page.getByRole('combobox', { name: 'Buscar un comando' });

    await input.fill('card');
    await input.press('ArrowDown');

    await expect(page.getByRole('option', { selected: true })).toContainText(
      '/card bank',
    );
    await expect(page.locator('[data-preview="card-bank"]')).toBeVisible();
    await expect(page.locator('[data-preview="card-bank"]')).toContainText(
      'Cómo se usa',
    );
  });

  test('[SUCCESS] activates the entry the user clicks', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('option', { name: /\/rates/ }).click();

    await expect(page.getByRole('option', { selected: true })).toContainText(
      '/rates',
    );
    await expect(page.getByText('Indicadores de hoy')).toBeVisible();
  });
});

test.describe('without JavaScript', () => {
  test.use({ javaScriptEnabled: false });

  test('[ERROR] hides the list filter, which cannot work', async ({ page }) => {
    await page.goto('/');

    await expect(page.getByLabel('Filtrar la lista')).toBeHidden();
  });

  test('[SUCCESS] still shows the first example and the whole list', async ({
    page,
  }) => {
    await page.goto('/');

    await expect(page.getByText('Sonando ahora')).toBeVisible();
    await expect(page.locator('#comandos [data-entry]')).toHaveCount(52);
  });
});
