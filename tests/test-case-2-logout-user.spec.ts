import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { SignupPage } from '../pages/signup.page';
import { testDataManager } from '../utils/test-data.util';
import { logger } from '../utils/logger.util';

test.describe('Test Case 2: Logout User', () => {
  let userData: any;
  const consoleLogs: string[] = [];
  
  // Setup: Create and login a user first
  test.beforeEach(async ({ page }) => {
    test.setTimeout(60000); // 1 minute

    userData = testDataManager.getUniqueUserData();
    
    // Pre-register and login a user
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);

    await homePage.navigateToHomePage();
    await homePage.clickSignupLoginButton();
    await loginPage.signupWithNameAndEmail(userData.name, userData.email);
    // await signupPage.completeRegistration(userData);
    await signupPage.clickContinueButton();
    
    // Verify user is logged in before starting logout test
    await homePage.verifyUserIsLoggedIn(userData.name);
  });

  test('should successfully logout user @smoke @logout @success', async ({ page }) => {
    test.setTimeout(90000); // 90 seconds

    // Capture console messages during test execution
    page.on('console', msg => {
        const logMessage = `[${msg.type().toUpperCase()}] ${msg.text()}`;
        consoleLogs.push(logMessage);
    });
    
    logger.setTestName('Logout User');
    
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);


    // REMOVED: Event listeners that were causing cleanup issues

    try {
      logger.step('Step 1-8: User is already logged in (from beforeEach)');
      await homePage.verifyUserIsLoggedIn(userData.name);

      logger.step('Step 9: Click Logout button');
      await homePage.clickLogoutButton();

      logger.step('Step 10: Verify user is navigated to login page');
      await loginPage.verifyUserIsOnLoginPage();
      await homePage.verifyUserIsLoggedOut();

      // Cleanup: Login and delete the test account
      await loginPage.loginWithCredentials(userData.email, userData.password);
      await homePage.clickDeleteAccountLink();
      await signupPage.verifyAccountDeletedPage();

      logger.info('Test Case 2 completed successfully');

      // console logs at the end (safe)
      if (consoleLogs.length > 0) {
          test.info().attach('console-logs', {
              body: consoleLogs.join('\n'),
              contentType: 'text/plain'
          });
      }

    } catch (error) {
      logger.error('Test Case 2 failed', error as Error);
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
