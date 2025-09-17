import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page'; 
import { SignupPage } from '../pages/signup.page';
import { testDataManager } from '../utils/test-data.util';
import { logger } from '../utils/logger.util';

test.describe('Test Case 4: Login User with Correct Credentials', () => {
  let userData: any;
  const consoleLogs: string[] = [];


  // Setup: Create a user account first
  test.beforeEach(async ({ page }) => {
    userData = testDataManager.getUniqueUserData();

    // Pre-register a user for login testing
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);

    await homePage.navigateToHomePage();
    await homePage.clickSignupLoginButton();
    await loginPage.signupWithNameAndEmail(userData.name, userData.email);
    await signupPage.completeRegistration(userData);
    await signupPage.clickContinueButton();

    // Logout to prepare for login test
    await homePage.clickLogoutButton();
  });

  test('should successfully login with correct credentials @smoke @login @success', async ({ page }) => {
    logger.setTestName('Login User with Correct Credentials');
    
    // Capture console messages during test execution
    page.on('console', msg => {
        const logMessage = `[${msg.type().toUpperCase()}] ${msg.text()}`;
        consoleLogs.push(logMessage);
    });

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page); 
    const signupPage = new SignupPage(page);

    try {
      logger.step('Step 1-3: Launch browser and verify home page');
      await homePage.navigateToHomePage();
      await homePage.verifyHomePageIsVisible();

      logger.step('Step 4-5: Click Signup/Login and verify login section');
      await homePage.clickSignupLoginButton();
      await loginPage.verifyLoginPageIsDisplayed();

      logger.step('Step 6-7: Enter correct credentials and login');
      await loginPage.loginWithCredentials(userData.email, userData.password);

      logger.step('Step 8: Verify user is logged in');
      await homePage.verifyUserIsLoggedIn(userData.name);

      logger.step('Step 9: Delete account for cleanup');
      await homePage.clickDeleteAccountLink();

      logger.step('Step 10: Verify account deleted');
      await signupPage.verifyAccountDeletedPage();

      logger.info('Test Case 4 completed successfully');

      // console logs at the end (safe)
      if (consoleLogs.length > 0) {
          test.info().attach('console-logs', {
              body: consoleLogs.join('\n'),
              contentType: 'text/plain'
          });
      }

    } catch (error) {
        logger.error('Test Case 4 failed', error as Error);
        // Take screenshot on failure
        const screenshot = await page.screenshot({ fullPage: true });
        test.info().attach('failure-screenshot', {
            body: screenshot,
            contentType: 'image/png'
        });
        throw error;
    }
  });
});