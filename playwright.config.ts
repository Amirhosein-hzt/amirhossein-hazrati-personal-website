import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  fullyParallel: false,
  workers: 1,
  use: {
    browserName: 'chromium',
    channel: process.env.PLAYWRIGHT_CHROMIUM_CHANNEL ?? 'chrome',
    baseURL: 'http://127.0.0.1:4322',
  },
  webServer: {
    command: `"${process.execPath}" ./node_modules/astro/bin/astro.mjs preview --port 4322 --host 127.0.0.1`,
    url: 'http://127.0.0.1:4322/',
    reuseExistingServer: !process.env.CI,
  },
});
