// @ts-check
/**
 * @see https://playwright.dev/docs/test-configuration
 */
const {  devices, defineConfig } = require ('@playwright/test');


const config = defineConfig({

  testDir: './tests',

  forbidOnly: !!process.env.CI,
  fullyParallel: false,
  retries: process.env.CI ? 2:1,
  workers: process.env.CI ? 2:4,

  timeout: 30000,
  globalTimeout: 600000,

  expect:{
     timeout: 30000,
  },
  
  use: {
    actionTimeout: 20000,
    navigationTimeout: 20000,
    baseURL: 'https://www.saucedemo.com/',
    headless: !!process.env.CI,
    browserName: 'chromium',

    screenshot: 'only-on-failure',
    trace: 'on-first-retry',
    video: 'retain-on-failure',
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },

    // {
    //   name: 'firefox',
    //   use: { ...devices['Desktop Firefox'] },
    // },

    // {
    //   name: 'webkit',
    //   use: { ...devices['Desktop Safari'] },
    // },
    ],
    
  reporter: [
    ['list'],
    ['html', {open:'never'}],
  ],
});

module.exports = config;
