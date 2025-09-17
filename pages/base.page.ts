import { Page, Locator, expect } from '@playwright/test';
import { TestConfig } from '../config/test.config';

export abstract class BasePage {
  protected page: Page;
  protected config: TestConfig;

  constructor(page: Page) {
    this.page = page;
    this.config = new TestConfig();
  }

  /**
   * Navigate to a specific URL
   */
  async navigateTo(url: string): Promise<void> {
    await this.page.goto(url);
  }

  /**
   * Wait for page to load completely
   */
  async waitForPageLoad(): Promise<void> {
    await this.page.waitForLoadState('domcontentloaded', { timeout: 60000 });
  }

  /**
   * Take screenshot with custom name
   */
  async takeScreenshot(name: string): Promise<void> {
    await this.page.screenshot({ 
      path: `test-results/screenshots/${name}.png`,
      fullPage: true 
    });
  }

  /**
   * Get page title
   */
  async getTitle(): Promise<string> {
    return await this.page.title();
  }

  /**
   * Get current URL
   */
  async getCurrentUrl(): Promise<string> {
    return this.page.url();
  }

  /**
   * Click element with retry mechanism
   */
  async clickElement(locator: string): Promise<void> {
    const element = this.page.locator(locator);
    await element.waitFor({ state: 'visible' });
    await element.click();
  }

  /**
   * Fill input field
   */
  async fillInput(locator: string, text: string): Promise<void> {
    const element = this.page.locator(locator);
    await element.waitFor({ state: 'visible' });
    await element.fill(text);
  }

  /**
   * Select option from dropdown
   */
  async selectOption(locator: string, value: string): Promise<void> {
    const element = this.page.locator(locator);
    await element.waitFor({ state: 'visible' });
    await element.selectOption(value);
  }

  /**
   * Check if element is visible
   */
  async isElementVisible(locator: string): Promise<boolean> {
    try {
      await this.page.locator(locator).waitFor({ state: 'visible', timeout: 5000 });
      return true;
    } catch {
      return false;
    }
  }

  /**
   * Wait for element to be visible
   */
  async waitForElement(locator: string, timeout: number = 10000): Promise<void> {
    await this.page.locator(locator).waitFor({ state: 'visible', timeout });
  }

  /**
   * Get element text
   */
  async getElementText(locator: string): Promise<string> {
    const element = this.page.locator(locator);
    await element.waitFor({ state: 'visible' });
    return await element.textContent() || '';
  }

  /**
   * Verify element contains text
   */
  async verifyElementContainsText(locator: string, expectedText: string): Promise<void> {
    await expect(this.page.locator(locator)).toContainText(expectedText);
  }

  /**
   * Verify element is visible
   */
  async verifyElementIsVisible(locator: string): Promise<void> {
    await expect(this.page.locator(locator)).toBeVisible();
  }

  /**
   * Verify page title
   */
  async verifyPageTitle(expectedTitle: string): Promise<void> {
    await expect(this.page).toHaveTitle(expectedTitle);
  }

  /**
   * Verify URL contains text
   */
  async verifyUrlContains(expectedUrlPart: string): Promise<void> {
    await expect(this.page).toHaveURL(new RegExp(expectedUrlPart));
  }
}
