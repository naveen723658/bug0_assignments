import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { testDataManager } from '../utils/test-data.util';
import { logger } from '../utils/logger.util';

test.describe('Test Case 3: Login User with Incorrect Credentials', () => {
  test('should show error message for incorrect credentials @smoke @login @failure', async ({ page }) => {
    logger.setTestName('Login User with Incorrect Credentials');

    // Capture console messages during test execution
    const consoleLogs: string[] = [];
    page.on('console', msg => {
        const logMessage = `[${msg.type().toUpperCase()}] ${msg.text()}`;
        consoleLogs.push(logMessage);
    });

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const invalidUser = testDataManager.getInvalidUserData();

    try {

      logger.step('Step 1-3: Launch browser and verify home page');
      await homePage.navigateToHomePage();
      await homePage.verifyHomePageIsVisible();

      logger.step('Step 4-5: Click Signup/Login and verify login section');
      await homePage.clickSignupLoginButton();
      await loginPage.verifyLoginPageIsDisplayed();

      logger.step('Step 6-7: Enter incorrect credentials and attempt login');
      await loginPage.loginWithCredentials(invalidUser.email, invalidUser.password);

      logger.step('Step 8: Verify error message is displayed');
      await loginPage.verifyLoginErrorMessage();

      logger.info('Test Case 3 completed successfully');

      // console logs at the end (safe)
      if (consoleLogs.length > 0) {
          test.info().attach('console-logs', {
              body: consoleLogs.join('\n'),
              contentType: 'text/plain'
          });
      }
    } catch (error) {
        logger.error('Test Case 3 failed', error as Error);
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
