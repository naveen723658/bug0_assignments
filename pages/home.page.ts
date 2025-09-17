import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { HomePageLocators } from '../locators/home.locators';

export class HomePage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Navigate to home page
   */
  async navigateToHomePage(): Promise<void> {
    await this.navigateTo('/');
    await this.waitForPageLoad();
  }

  /**
   * Verify home page is visible
   */
  async verifyHomePageIsVisible(): Promise<void> {
    await this.verifyElementIsVisible(HomePageLocators.MAIN_HEADING);
    await this.verifyUrlContains('automationexercise.com');
  }

  /**
   * Click on Signup/Login button
   */
  async clickSignupLoginButton(): Promise<void> {
    await this.clickElement(HomePageLocators.SIGNUP_LOGIN_BUTTON);
  }

  /**
   * Click on Logout button
   */
  async clickLogoutButton(): Promise<void> {
    await this.clickElement(HomePageLocators.LOGOUT_BUTTON);
  }

  /**
   * Click on Delete Account link
   */
  async clickDeleteAccountLink(): Promise<void> {
    await this.clickElement(HomePageLocators.DELETE_ACCOUNT_LINK);
  }

  /**
   * Verify user is logged in
   */
  async verifyUserIsLoggedIn(username: string): Promise<void> {
    await this.verifyElementIsVisible(HomePageLocators.LOGGED_IN_USER);
    await this.verifyElementContainsText(HomePageLocators.LOGGED_IN_USER, username);
  }

  /**
   * Verify user is logged out (login button is visible)
   */
  async verifyUserIsLoggedOut(): Promise<void> {
    await this.verifyElementIsVisible(HomePageLocators.SIGNUP_LOGIN_BUTTON);
  }

  /**
   * Get logged in username
   */
  async getLoggedInUsername(): Promise<string> {
    const fullText = await this.getElementText(HomePageLocators.LOGGED_IN_USER);
    return fullText.replace('Logged in as ', '');
  }
}
