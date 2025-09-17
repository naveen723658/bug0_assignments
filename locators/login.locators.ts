export class LoginPageLocators {
  // Login section
  static readonly LOGIN_SECTION = '.login-form';
  static readonly LOGIN_HEADING = 'h2:has-text("Login to your account")';
  static readonly LOGIN_EMAIL_INPUT = 'input[data-qa="login-email"]';
  static readonly LOGIN_PASSWORD_INPUT = 'input[data-qa="login-password"]';
  static readonly LOGIN_BUTTON = 'button[data-qa="login-button"]';
  static readonly LOGIN_ERROR_MESSAGE = 'p:has-text("Your email or password is incorrect!")';

  // Signup section
  static readonly SIGNUP_SECTION = '.signup-form';
  static readonly SIGNUP_HEADING = 'h2:has-text("New User Signup!")';
  static readonly SIGNUP_NAME_INPUT = 'input[data-qa="signup-name"]';
  static readonly SIGNUP_EMAIL_INPUT = 'input[data-qa="signup-email"]';
  static readonly SIGNUP_BUTTON = 'button[data-qa="signup-button"]';
  static readonly SIGNUP_ERROR_MESSAGE = 'p:has-text("Email Address already exist!")';
}
