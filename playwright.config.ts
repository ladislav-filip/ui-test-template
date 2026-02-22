import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

dotenv.config({
  path: path.resolve(__dirname, '.env.local'),
  override: false, // OS env ma prednost!
});

const headless = process.env.HEADLESS === 'true';
const retries = process.env.RETRIES ? parseInt(process.env.RETRIES) : process.env.CI ? 2 : 0;
const trace = process.env.CI ? 'on-first-retry' : 'off';
const screenshot = process.env.CI
  ? 'only-on-failure'
  : process.env.SCREENSHOT_ON_FAILURE === 'true'
  ? 'only-on-failure'
  : 'off';
const workers = process.env.CI ? 1 : process.env.WORKERS ? parseInt(process.env.WORKERS) : undefined;
const baseURL = process.env.BASE_URL || 'http://localhost:3000';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: retries,
  workers: workers,
  reporter: 'html',

  use: {
    baseURL: baseURL,
    viewport: { width: 1920, height: 1280 },
    launchOptions: {
      args: headless ? [] : ['--window-size=1920,1280'],
    },
    trace: trace,
    screenshot: screenshot,
    headless: headless,
  },

  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },
  ],
});
