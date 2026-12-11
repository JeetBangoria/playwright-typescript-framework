import { defineConfig, devices } from '@playwright/test';

/**
 * Test framework configuration.
 *
 * Projects:
 * - ui: browser tests against the Sauce Demo shop (https://www.saucedemo.com)
 * - api: REST tests against Restful Booker (https://restful-booker.herokuapp.com)
 *
 * Sauce Demo exposes its element hooks as `data-test`, so the test-id
 * attribute is configured project-wide.
 */
export default defineConfig({
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: process.env.CI
    ? [['list'], ['html', { open: 'never' }], ['junit', { outputFile: 'results/junit.xml' }]]
    : [['list'], ['html', { open: 'never' }]],
  use: {
    testIdAttribute: 'data-test',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [
    {
      name: 'ui',
      testDir: './tests/ui',
      use: {
        ...devices['Desktop Chrome'],
        baseURL: 'https://www.saucedemo.com',
      },
    },
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: 'https://restful-booker.herokuapp.com',
        extraHTTPHeaders: { 'Content-Type': 'application/json' },
      },
    },
  ],
});
