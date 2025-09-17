export class HomePageLocators {
  // Navigation elements
  static readonly SIGNUP_LOGIN_BUTTON = 'a[href="/login"]';
  static readonly HOME_LINK = 'a[href="/"]';
  static readonly PRODUCTS_LINK = 'a[href="/products"]';
  static readonly CART_LINK = 'a[href="/view_cart"]';
  static readonly CONTACT_US_LINK = 'a[href="/contact_us"]';
  static readonly LOGOUT_BUTTON = 'a[href="/logout"]';

  // Header elements
  static readonly LOGGED_IN_USER = 'a:has-text("Logged in as")';
  static readonly DELETE_ACCOUNT_LINK = 'a[href="/delete_account"]';

  // Main content
  static readonly MAIN_HEADING = 'h1 >> nth=0';
  static readonly FEATURES_SECTION = '[class*="features_items"]';

  // Footer
  static readonly SUBSCRIPTION_SECTION = 'div.single-widget h2:has-text("Subscription")';
  static readonly SUBSCRIPTION_EMAIL_INPUT = '#susbscribe_email';
  static readonly SUBSCRIPTION_SUBMIT_BUTTON = '#subscribe';
  static readonly SUBSCRIPTION_SUCCESS_MESSAGE = 'div.alert-success';
}
