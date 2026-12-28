require('dotenv').config();

const { defineConfig } = require('@playwright/test');

module.exports = defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  retries: process.env.CI ? 2 : 0,
  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL || 'https://practicesoftwaretesting.com',
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
  },

  projects: [
    {
      name: 'chromium',
      testMatch: '**/ui/**/*.spec.js',
      use: { browserName: 'chromium' },
    },
    {
      name: 'firefox',
      testMatch: '**/ui/**/*.spec.js',
      use: { browserName: 'firefox' },
    },
    {
      name: 'webkit',
      testMatch: '**/ui/**/*.spec.js',
      use: { browserName: 'webkit' },
    },
    {
      name: 'api',
      testMatch: '**/api/**/*.spec.js',
    },
  ],
});
