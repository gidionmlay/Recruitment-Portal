import { defineConfig, devices } from '@playwright/test';
const production = process.env.PLAYWRIGHT_PRODUCTION === '1';
export default defineConfig({
  testDir: './tests',
  testIgnore: production ? [] : ['**/production.spec.ts'],
  timeout: 60_000,
  fullyParallel: true,
  reporter: 'list',
  use: {
    baseURL: production ? 'http://127.0.0.1:4173' : 'http://127.0.0.1:5173',
    trace: 'retain-on-failure',
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'mobile-chromium', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: production ? 'npm run preview' : 'npm run dev',
    url: production ? 'http://127.0.0.1:4173' : 'http://127.0.0.1:5173',
    reuseExistingServer: !process.env.CI,
    timeout: 30000,
  },
});
