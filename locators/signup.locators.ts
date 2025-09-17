export class SignupPageLocators {
  // Account information section
  static readonly ACCOUNT_INFO_HEADING = 'h2:has-text("Enter Account Information")';
  static readonly TITLE_MR_RADIO = '#id_gender1';
  static readonly TITLE_MRS_RADIO = '#id_gender2';
  static readonly NAME_INPUT = '#name';
  static readonly EMAIL_INPUT = '#email';
  static readonly PASSWORD_INPUT = '#password';

  // Date of birth
  static readonly DOB_DAY_SELECT = '#days';
  static readonly DOB_MONTH_SELECT = '#months';
  static readonly DOB_YEAR_SELECT = '#years';

  // Checkboxes
  static readonly NEWSLETTER_CHECKBOX = '#newsletter';
  static readonly OFFERS_CHECKBOX = '#optin';

  // Address information
  static readonly FIRST_NAME_INPUT = '#first_name';
  static readonly LAST_NAME_INPUT = '#last_name';
  static readonly COMPANY_INPUT = '#company';
  static readonly ADDRESS1_INPUT = '#address1';
  static readonly ADDRESS2_INPUT = '#address2';
  static readonly COUNTRY_SELECT = '#country';
  static readonly STATE_INPUT = '#state';
  static readonly CITY_INPUT = '#city';
  static readonly ZIPCODE_INPUT = '#zipcode';
  static readonly MOBILE_INPUT = '#mobile_number';

  // Submit button
  static readonly CREATE_ACCOUNT_BUTTON = 'button[data-qa="create-account"]';

  // Success page
  static readonly ACCOUNT_CREATED_HEADING = 'h2:has-text("Account Created!")';
  static readonly CONTINUE_BUTTON = 'a[data-qa="continue-button"]';

  // Delete account page
  static readonly ACCOUNT_DELETED_HEADING = 'h2:has-text("Account Deleted!")';
}
