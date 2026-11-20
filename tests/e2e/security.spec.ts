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
    await page.getByLabel('Find a command').fill('chile');
    await page.getByRole('button', { name: 'Dark theme' }).click();
    await page.getByRole('button', { name: 'ES', exact: true }).click();

    const violations = await page.evaluate(
      () => (window as unknown as { cspViolations: string[] }).cspViolations,
    );

    expect(violations).toEqual([]);
    await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
    await expect(
      page.locator('.embed[data-embed="weather"]:visible'),
    ).toHaveCSS('border-left-color', 'rgb(251, 191, 36)');
  });

  test('[ERROR] the legal pages break no rule of the policy when the language changes', async ({
    page,
  }) => {
    await page.addInitScript(() => {
      const violations: string[] = [];
      Object.assign(window, { cspViolations: violations });
      document.addEventListener('securitypolicyviolation', event => {
        violations.push(`${event.violatedDirective} ${event.blockedURI}`);
      });
    });

    await page.goto('/privacy-policy');
    await page.getByRole('button', { name: 'ES', exact: true }).click();

    const violations = await page.evaluate(
      () => (window as unknown as { cspViolations: string[] }).cspViolations,
    );

    expect(violations).toEqual([]);
    await expect(page.locator('html')).toHaveAttribute('lang', 'es-ES');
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

  test('[SUCCESS] sets a hash-based policy that allows no inline styles', async ({
    page,
  }) => {
    await page.goto('/');
    const policy = await page
      .locator('meta[http-equiv="content-security-policy"]')
      .getAttribute('content');

    expect(policy).toMatch(/style-src 'self' 'sha256-/);
    expect(policy).not.toContain('unsafe-inline');
    await expect(
      page.locator('.embed[data-embed="music-play"]:visible'),
    ).toHaveCSS('border-left-color', 'rgb(88, 101, 242)');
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
