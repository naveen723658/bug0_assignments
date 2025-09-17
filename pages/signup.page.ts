import { Page } from '@playwright/test';
import { BasePage } from './base.page';
import { SignupPageLocators } from '../locators/signup.locators';

export interface UserData {
  name: string;
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  company: string;
  address1: string;
  address2: string;
  country: string;
  state: string;
  city: string;
  zipcode: string;
  mobileNumber: string;
}

export class SignupPage extends BasePage {
  constructor(page: Page) {
    super(page);
  }

  /**
   * Verify account information page is displayed
   */
  async verifyAccountInformationPageIsDisplayed(): Promise<void> {
    await this.verifyElementIsVisible(SignupPageLocators.ACCOUNT_INFO_HEADING);
    await this.verifyElementContainsText(
      SignupPageLocators.ACCOUNT_INFO_HEADING, 
      'Enter Account Information'
    );
  }

  /**
   * Fill account information form
   */
  async fillAccountInformation(userData: UserData): Promise<void> {
    // Select title (Mr./Mrs.)
    await this.clickElement(SignupPageLocators.TITLE_MR_RADIO);

    // Verify name and email are pre-filled
    await this.verifyElementIsVisible(SignupPageLocators.NAME_INPUT);
    await this.verifyElementIsVisible(SignupPageLocators.EMAIL_INPUT);

    // Fill password
    await this.fillInput(SignupPageLocators.PASSWORD_INPUT, userData.password);

    // Select date of birth
    await this.selectOption(SignupPageLocators.DOB_DAY_SELECT, '15');
    await this.selectOption(SignupPageLocators.DOB_MONTH_SELECT, 'May');
    await this.selectOption(SignupPageLocators.DOB_YEAR_SELECT, '1990');

    // Check newsletter and offers checkboxes
    await this.clickElement(SignupPageLocators.NEWSLETTER_CHECKBOX);
    await this.clickElement(SignupPageLocators.OFFERS_CHECKBOX);
  }

  /**
   * Fill address information
   */
  async fillAddressInformation(userData: UserData): Promise<void> {
    await this.fillInput(SignupPageLocators.FIRST_NAME_INPUT, userData.firstName);
    await this.fillInput(SignupPageLocators.LAST_NAME_INPUT, userData.lastName);
    await this.fillInput(SignupPageLocators.COMPANY_INPUT, userData.company);
    await this.fillInput(SignupPageLocators.ADDRESS1_INPUT, userData.address1);
    await this.fillInput(SignupPageLocators.ADDRESS2_INPUT, userData.address2);
    await this.selectOption(SignupPageLocators.COUNTRY_SELECT, userData.country);
    await this.fillInput(SignupPageLocators.STATE_INPUT, userData.state);
    await this.fillInput(SignupPageLocators.CITY_INPUT, userData.city);
    await this.fillInput(SignupPageLocators.ZIPCODE_INPUT, userData.zipcode);
    await this.fillInput(SignupPageLocators.MOBILE_INPUT, userData.mobileNumber);
  }

  /**
   * Click create account button
   */
  async clickCreateAccountButton(): Promise<void> {
    await this.clickElement(SignupPageLocators.CREATE_ACCOUNT_BUTTON);
  }

  /**
   * Verify account created page
   */
  async verifyAccountCreatedPage(): Promise<void> {
    await this.verifyElementIsVisible(SignupPageLocators.ACCOUNT_CREATED_HEADING);
    await this.verifyElementContainsText(
      SignupPageLocators.ACCOUNT_CREATED_HEADING,
      'Account Created!'
    );
  }

  /**
   * Click continue button
   */
  async clickContinueButton(): Promise<void> {
    await this.clickElement(SignupPageLocators.CONTINUE_BUTTON);
  }

  /**
   * Verify account deleted page
   */
  async verifyAccountDeletedPage(): Promise<void> {
    await this.verifyElementIsVisible(SignupPageLocators.ACCOUNT_DELETED_HEADING);
    await this.verifyElementContainsText(
      SignupPageLocators.ACCOUNT_DELETED_HEADING,
      'Account Deleted!'
    );
  }

  /**
   * Complete registration process
   */
  async completeRegistration(userData: UserData): Promise<void> {
    await this.fillAccountInformation(userData);
    await this.fillAddressInformation(userData);
    await this.clickCreateAccountButton();
  }
}
