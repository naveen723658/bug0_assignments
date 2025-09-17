import { Page, expect } from '@playwright/test';
import { BasePage } from './base.page';
import { LoginPageLocators } from '../locators/login.locators';

export class LoginPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify login page is displayed
   */
  async verifyLoginPageIsDisplayed(): Promise<void> {
    await this.verifyElementIsVisible(LoginPageLocators.LOGIN_SECTION);
    await this.verifyElementContainsText(LoginPageLocators.LOGIN_HEADING, 'Login to your account');
  }

  /**
   * Verify signup section is displayed
   */
  async verifySignupSectionIsDisplayed(): Promise<void> {
    await this.verifyElementIsVisible(LoginPageLocators.SIGNUP_SECTION);
    await this.verifyElementContainsText(LoginPageLocators.SIGNUP_HEADING, 'New User Signup!');
  }

  /**
   * Login with email and password
   */
  async loginWithCredentials(email: string, password: string): Promise<void> {
    await this.fillInput(LoginPageLocators.LOGIN_EMAIL_INPUT, email);
    await this.fillInput(LoginPageLocators.LOGIN_PASSWORD_INPUT, password);
    await this.clickElement(LoginPageLocators.LOGIN_BUTTON);
  }

  /**
   * Signup with name and email
   */
  async signupWithNameAndEmail(name: string, email: string): Promise<void> {
    await this.fillInput(LoginPageLocators.SIGNUP_NAME_INPUT, name);
    await this.fillInput(LoginPageLocators.SIGNUP_EMAIL_INPUT, email);
    await this.clickElement(LoginPageLocators.SIGNUP_BUTTON);
  }

  /**
   * Verify login error message
   */
  async verifyLoginErrorMessage(): Promise<void> {
    await this.verifyElementIsVisible(LoginPageLocators.LOGIN_ERROR_MESSAGE);
    await this.verifyElementContainsText(
      LoginPageLocators.LOGIN_ERROR_MESSAGE, 
      'Your email or password is incorrect!'
    );
  }

  /**
   * Verify signup error message for existing email
   */
  async verifySignupErrorMessage(): Promise<void> {
    await this.verifyElementIsVisible(LoginPageLocators.SIGNUP_ERROR_MESSAGE);
    await this.verifyElementContainsText(
      LoginPageLocators.SIGNUP_ERROR_MESSAGE, 
      'Email Address already exist!'
    );
  }

  /**
   * Verify user is redirected to login page after logout
   */
  async verifyUserIsOnLoginPage(): Promise<void> {
    await this.verifyUrlContains('/login');
    await this.verifyLoginPageIsDisplayed();
  }
}
