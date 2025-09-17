import { test } from '@playwright/test';

export class Logger {
  private static instance: Logger;
  private testName: string = '';

  private constructor() {}

  public static getInstance(): Logger {
    if (!Logger.instance) {
      Logger.instance = new Logger();
    }
    return Logger.instance;
  }

  public setTestName(testName: string): void {
    this.testName = testName;
  }

  public info(message: string): void {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [INFO] [${this.testName}] ${message}`;
    console.log(logMessage);
    this.attachToTestIfAvailable('log-info', logMessage);
  }

  public error(message: string, error?: Error): void {
    const timestamp = new Date().toISOString();
    const errorStack = error ? `\n${error.stack}` : '';
    const logMessage = `[${timestamp}] [ERROR] [${this.testName}] ${message}${errorStack}`;
    console.error(logMessage);
    this.attachToTestIfAvailable('log-error', logMessage);
  }

  public warn(message: string): void {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [WARN] [${this.testName}] ${message}`;
    console.warn(logMessage);
    this.attachToTestIfAvailable('log-warning', logMessage);
  }

  public debug(message: string): void {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [DEBUG] [${this.testName}] ${message}`;
    console.debug(logMessage);
    this.attachToTestIfAvailable('log-debug', logMessage);
  }

  public step(stepDescription: string): void {
    const timestamp = new Date().toISOString();
    const logMessage = `[${timestamp}] [STEP] [${this.testName}] ${stepDescription}`;
    console.log(logMessage);
    this.attachToTestIfAvailable('test-step', logMessage);
  }

  private attachToTestIfAvailable(attachmentName: string, logMessage: string): void {
    try {
      const testInfo = test.info();
      if (testInfo) {
        testInfo.attach(attachmentName, {
          body: logMessage,
          contentType: 'text/plain'
        });
      }
    } catch {
      // Not in a test context, do nothing (safe for globalSetup/teardown)
    }
  }
}

export const logger = Logger.getInstance();
