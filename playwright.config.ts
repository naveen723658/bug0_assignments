/// <reference types="node" />
import { defineConfig, devices } from '@playwright/test';
import { TestConfig } from './config/test.config';


const config = new TestConfig();

/**
 * See https://playwright.dev/docs/test-configuration.
 */
export default defineConfig({
  testDir: './tests',
  /* Run tests in files in parallel */
  fullyParallel: config.parallelTesting,
  /* Fail the build on CI if you accidentally left test.only in the source code. */
  forbidOnly: !!process.env.CI,
  /* Retry on CI only */
  retries: process.env.CI ? 2 : 0,
  /* Opt out of parallel tests on CI. */
  workers: process.env.CI ? config.maxThreads : 1,
  /* Shared settings for all the projects below. See https://playwright.dev/docs/api/class-testoptions. */
  use: {
    /* Base URL to use in actions like `await page.goto('/')`. */
    baseURL: config.baseUrl,

    /* Collect trace when retrying the failed test. See https://playwright.dev/docs/trace-viewer */
    trace: 'on-first-retry',

    /* Screenshots */
    // screenshot: config.screenshots ? 'only-on-failure' : 'off',
    screenshot: config.screenshots ? 'on' : 'off',

    /* Video recording */
    video: config.screenRecording ? 'on' : 'off',
    // video: config.screenRecording ? 'retain-on-failure' : 'off',

    viewport: {
      width: config.browserWidth || 1920, 
      height: config.browserHeight || 1080 
    },

    /* Context options */
    contextOptions: {
      recordVideo: config.screenRecording ? {
        dir: 'test-results/videos',
        size: { width: config.browserWidth, height: config.browserHeight }

      } : undefined
    }
  },

  /* Configure projects for major browsers */
  projects: [
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        viewport: {
          width: config.browserWidth || 1920,
          height: config.browserHeight || 1080
        },
        // Enable network logging
        contextOptions: {
          recordHar: config.networkLogs ? { 
            path: 'test-results/network-logs/chromium.har',
            mode: 'minimal'
          } : undefined
        }
      },
      
    }
  ],

  /* Reporter configuration */
  reporter: [
    ['html', { 
      outputFolder: 'reports/html-report',
      open: 'never'
    }],
    ['json', { 
      outputFile: 'reports/test-results.json' 
    }],
    ['allure-playwright', {
      detail: true,
      outputFolder: 'allure-results',
      suiteTitle: false,
      environmentInfo: {
        'Test Environment': process.env.TEST_ENV || 'local',
        'Browser': 'Multi-browser',
        'OS': process.platform,
        'Node Version': process.version
      }
    }]
  ],

  /* Global setup and teardown */
  globalSetup: './utils/global-setup.ts',
  globalTeardown: './utils/global-teardown.ts',

  /* Output directory for test artifacts */
  outputDir: 'test-results/artifacts',

  /* Maximum time one test can run for. */
  timeout: 90 * 1000,




  /* Maximum time expect() should wait for the condition to be met. */
  expect: {
    timeout: 60 * 1000 // 60 seconds
  }
});
