import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  timeout: 160000,
  expect: {
    timeout: 80 * 1000
  },
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 3 : 0,
  workers: process.env.CI ? 2 : undefined,
  reporter: 'html',
  use: {
    trace: 'retain-on-failure',
    launchOptions: {
      slowMo: 150
    }
  },
 // globalTeardown: './tests/global-teardown.ts',
  projects: [
    {
      name: 'API',
      testDir: 'tests/api',
      retries: 2,
      grep: undefined
    },

    {
      name: 'setup',
      testMatch: /.*\.setup\.ts/
    },

    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup']
    },

    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'], storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup']
    },

    {
      name: 'Mobile_WebKit',
      use: { ...devices['iPhone 12'], storageState: 'playwright/.auth/user.json' },

      dependencies: ['setup']
    },

    {
      name: 'Google_Chrome',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        storageState: 'playwright/.auth/user.json'
      },
      dependencies: ['setup']
    },

    {
      name: 'Mobile_Chrome',
      use: { ...devices['Pixel 5'], channel: 'chrome', storageState: 'playwright/.auth/user.json' },
      dependencies: ['setup']
    },

    {
      name: 'Google_Chrome_No_Retry',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome',
        storageState: 'playwright/.auth/user.json'
      },
      dependencies: ['setup'],
      retries: 0
    },
    {
      name: 'Google_Chrome_No_Retry_no_dep',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome'
      },
      retries: 0
    },
    {
      name: 'Google_Chrome_no_dep',
      use: {
        ...devices['Desktop Chrome'],
        channel: 'chrome'
      }
    },

    {
      name: 'firefox_no_dep',
      use: { ...devices['Desktop Firefox'] }
    },

    {
      name: 'webkit_no_dep',
      use: { ...devices['Desktop Safari'] }
    },

    {
      name: 'Mobile_WebKit_no_dep',
      use: { ...devices['iPhone 12'], viewport: { width: 1280, height: 800 } }
    },

    {
      name: 'Mobile_Chrome_no_dep',
      use: { ...devices['Pixel 5'], channel: 'chrome' }
    }
  ]
});
