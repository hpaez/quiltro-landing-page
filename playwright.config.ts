import { defineConfig, devices } from '@playwright/test';

const isCi = Boolean(process.env['CI']);
const chromePath = process.env['CHROME_PATH'];

export default defineConfig({
  testDir: 'tests/e2e',
  testMatch: '**/*.spec.ts',
  fullyParallel: true,
  forbidOnly: isCi,
  retries: isCi ? 1 : 0,
  reporter: isCi ? [['github'], ['list']] : 'list',
  use: {
    baseURL: 'http://localhost:4321',
    trace: 'retain-on-failure',
    ...(chromePath ? { launchOptions: { executablePath: chromePath } } : {}),
  },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: 'npx wrangler dev --port 4321 --ip 127.0.0.1 --log-level warn',
    url: 'http://localhost:4321',
    env: { WRANGLER_SEND_METRICS: 'false' },
    reuseExistingServer: !isCi,
  },
});
