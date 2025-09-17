import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/home.page';
import { LoginPage } from '../pages/login.page';
import { SignupPage } from '../pages/signup.page';
import { testDataManager } from '../utils/test-data.util';
import { logger } from '../utils/logger.util';

test.describe('Test Case 1: Register User', () => {
  test('should successfully register a new user @smoke @registration @success', async ({ page }) => {
    test.setTimeout(120000);
    logger.setTestName('Register User');

    const consoleLogs: string[] = [];
    // Capture console messages during test execution
    page.on('console', msg => {
        const logMessage = `[${msg.type().toUpperCase()}] ${msg.text()}`;
        consoleLogs.push(logMessage);
    });

    const homePage = new HomePage(page);
    const loginPage = new LoginPage(page);
    const signupPage = new SignupPage(page);
    const userData = testDataManager.getUniqueUserData();
    try {
        logger.step('Step 1-3: Launch browser and navigate to home page');
        await homePage.navigateToHomePage();
        await homePage.verifyHomePageIsVisible();

        logger.step('Step 4-5: Click Signup/Login button and verify signup section');
        await homePage.clickSignupLoginButton();
        await loginPage.verifySignupSectionIsDisplayed();

        logger.step('Step 6-7: Enter name and email, click Signup');
        await loginPage.signupWithNameAndEmail(userData.name, userData.email);

        logger.step('Step 8: Verify account information page is displayed');
        await signupPage.verifyAccountInformationPageIsDisplayed();

        logger.step('Step 9-12: Fill account details and address information');
        await signupPage.completeRegistration(userData);

        logger.step('Step 13-14: Verify account created');
        await signupPage.verifyAccountCreatedPage();

        logger.step('Step 15-16: Click Continue and verify user is logged in');
        await signupPage.clickContinueButton();
        await homePage.verifyUserIsLoggedIn(userData.name);

        logger.step('Step 17: Delete account');
        await homePage.clickDeleteAccountLink();

        logger.step('Step 18: Verify account deleted');
        await signupPage.verifyAccountDeletedPage();
        await signupPage.clickContinueButton();

        logger.info('Test Case 1 completed successfully');

        // console logs at the end (safe)
        if (consoleLogs.length > 0) {
            test.info().attach('console-logs', {
                body: consoleLogs.join('\n'),
                contentType: 'text/plain'
            });
        }
    } catch (error) {
        // Enable console and network logging for this test
        logger.error('Test Case 1 failed', error as Error);
      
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
