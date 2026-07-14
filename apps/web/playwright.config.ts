import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: { baseURL: 'http://127.0.0.1:4173/sofreh/', trace: 'on-first-retry' },
  webServer: {
    command: 'npm run build && npm run preview -- --host 127.0.0.1',
    url: 'http://127.0.0.1:4173/sofreh/',
    reuseExistingServer: !process.env.CI,
  },
  projects: [{ name: 'system-chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }],
});
