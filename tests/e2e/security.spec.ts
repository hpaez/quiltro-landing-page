import { expect, test } from '@playwright/test';

test.describe('security headers', () => {
  test('[ERROR] the page breaks no rule of its Content Security Policy', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const violations: string[] = [];
      Object.assign(window, { cspViolations: violations });
      document.addEventListener('securitypolicyviolation', event => {
        violations.push(`${event.violatedDirective} ${event.blockedURI}`);
      });
    });

    await page.goto('/');
    await page
      .getByRole('combobox', { name: 'Buscar un comando' })
      .fill('weather');
    await page.getByLabel('Filtrar la lista').fill('chile');

    const violations = await page.evaluate(
      () => (window as unknown as { cspViolations: string[] }).cspViolations,
    );

    expect(violations).toEqual([]);
    await expect(page.getByText('/weather Santiago')).toBeVisible();
  });

  test('[SUCCESS] sends the security headers with every page', async ({
    request,
  }) => {
    const headers = (await request.get('/')).headers();

    expect(headers['content-security-policy']).toContain("script-src 'self'");
    expect(headers['content-security-policy']).toContain(
      "frame-ancestors 'none'",
    );
    expect(headers['x-content-type-options']).toBe('nosniff');
    expect(headers['x-frame-options']).toBe('DENY');
    expect(headers['referrer-policy']).toBe('strict-origin-when-cross-origin');
    expect(headers['strict-transport-security']).toBe('max-age=31536000');
  });

  test('[SUCCESS] caches the hashed build files for a year', async ({
    page,
    request,
  }) => {
    await page.goto('/');
    const script = await page
      .locator('script[type="module"]')
      .first()
      .getAttribute('src');

    expect(script).toMatch(/^\/_astro\//);

    const headers = (await request.get(script ?? '')).headers();

    expect(headers['cache-control']).toBe(
      'public, max-age=31536000, immutable',
    );
  });
});
