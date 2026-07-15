import { defineConfig, devices } from '@playwright/test';

const portValue = process.env.SOFREH_E2E_PORT ?? '4173';
const port = Number(portValue);

if (!/^\d+$/.test(portValue) || !Number.isInteger(port) || port < 1 || port > 65_535) {
  throw new Error('SOFREH_E2E_PORT must be an integer between 1 and 65535.');
}

const baseURL = `http://127.0.0.1:${port}/sofreh/`;

export default defineConfig({
  testDir: './e2e',
  fullyParallel: true,
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',
  use: { baseURL, trace: 'on-first-retry' },
  webServer: {
    command: `npm run build && npm run preview -- --host 127.0.0.1 --port ${port} --strictPort`,
    url: baseURL,
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
  projects: [{ name: 'system-chrome', use: { ...devices['Desktop Chrome'], channel: 'chrome' } }],
});
