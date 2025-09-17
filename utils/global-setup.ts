import { chromium, FullConfig } from '@playwright/test';
import { TestConfig } from '../config/test.config';
import fs from 'fs';
import path from 'path';

// Use plain console logging here
const globalLogger = {
  info: (msg: string) => {
    const timestamp = new Date().toISOString();
    console.log(`[${timestamp}] [INFO] [GlobalSetup] ${msg}`);
  },
  error: (msg: string, error?: Error) => {
    const timestamp = new Date().toISOString();
    console.error(`[${timestamp}] [ERROR] [GlobalSetup] ${msg}${error ? '\\n' + error.stack : ''}`);
  }
};

async function globalSetup(config: FullConfig) {
  globalLogger.info('Starting global setup...');

  const testConfig = new TestConfig();

  // Create required directories
  const directories = [
    'test-results/screenshots',
    'test-results/videos',
    'test-results/network-logs',
    'test-results/artifacts',
    'test-results/console-logs',
    'reports'
  ];

  directories.forEach(dir => {
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
      globalLogger.info(`Created directory: ${dir}`);
    }
  });

  globalLogger.info(`Test Configuration:
    - Network Logs: ${testConfig.networkLogs}
    - Console Logs: ${testConfig.consoleLogs}
    - Script Logs: ${testConfig.scriptLogs}
    - Screen Recording: ${testConfig.screenRecording}
    - Screenshots: ${testConfig.screenshots}
    - Parallel Testing: ${testConfig.parallelTesting}
    - Max Threads: ${testConfig.maxThreads}
    - Base URL: ${testConfig.baseUrl}`);

  // Pre-warm browser
  const browser = await chromium.launch();
  const page = await browser.newPage();
  try {
    await page.goto(testConfig.baseUrl, { timeout: 60000 });
    globalLogger.info(`Successfully connected to ${testConfig.baseUrl}`);
  } catch (error) {
    globalLogger.error(`Failed to connect to ${testConfig.baseUrl}`, error as Error);
    throw error;
  } finally {
    await page.close();
    await browser.close();
  }

  globalLogger.info('Global setup completed successfully');
}

export default globalSetup;
