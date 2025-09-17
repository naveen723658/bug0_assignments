import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { SignupPage } from '../pages/signup.page';
import { testDataManager } from '../utils/test-data.util';
import { logger } from '../utils/logger.util';

test.describe('Test Case 5: Register User with Existing Email', () => {
  let existingUserData: any;
  const consoleLogs: string[] = [];

  // Setup: Create an existing user first
  test.beforeEach(async ({ page }) => {
    existingUserData = testDataManager.getUniqueUserData();

    // Pre-register a user to simulate existing email
    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);

    await homePage.navigateToHomePage();
    await homePage.clickSignupLoginButton();
    await loginPage.signupWithNameAndEmail(existingUserData.name, existingUserData.email);
    await signupPage.completeRegistration(existingUserData);
    await signupPage.clickContinueButton();
    await homePage.clickLogoutButton();
  });

  test('should show error when registering with existing email @smoke @registration @failure', async ({ page }) => {
    logger.setTestName('Register User with Existing Email');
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

        logger.step('Step 4-5: Click Signup/Login and verify signup section');
        await homePage.clickSignupLoginButton();
        await loginPage.verifySignupSectionIsDisplayed();

        logger.step('Step 6-7: Enter name and existing email, click Signup');
        await loginPage.signupWithNameAndEmail('New User', existingUserData.email);

        logger.step('Step 8: Verify error message for existing email');
        await loginPage.verifySignupErrorMessage();

        // Cleanup: Delete the existing test account
        await loginPage.loginWithCredentials(existingUserData.email, existingUserData.password);
        await homePage.clickDeleteAccountLink();
        await signupPage.verifyAccountDeletedPage();

        logger.info('Test Case 5 completed successfully');
        // console logs at the end (safe)
        if (consoleLogs.length > 0) {
            test.info().attach('console-logs', {
                body: consoleLogs.join('\n'),
                contentType: 'text/plain'
            });
        }
    } catch (error) {
        logger.error('Test Case 5 failed', error as Error);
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
