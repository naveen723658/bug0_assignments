import { TestConfig } from '../config/test.config';

export class TestDataManager {
  private static instance: TestDataManager;
  private config: TestConfig;

  private constructor() {
    this.config = new TestConfig();
  }

  public static getInstance(): TestDataManager {
    if (!TestDataManager.instance) {
      TestDataManager.instance = new TestDataManager();
    }
    return TestDataManager.instance;
  }

  /**
   * Generate unique email address
   */
  public generateUniqueEmail(prefix: string = 'testuser'): string {
    const timestamp = Date.now();
    const random = Math.floor(Math.random() * 1000);
    return `${prefix}${timestamp}${random}@example.com`;
  }

  /**
   * Generate random string
   */
  public generateRandomString(length: number = 8): string {
    const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
    let result = '';
    for (let i = 0; i < length; i++) {
      result += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return result;
  }

  /**
   * Get test user data with unique email
   */
  public getUniqueUserData() {
    const baseData = this.config.getTestData().validUser;
    return {
      ...baseData,
      name: `${baseData.firstName} ${baseData.lastName}`,
      email: this.generateUniqueEmail('newuser')
    };
  }

  /**
   * Get existing user data
   */
  public getExistingUserData() {
    return this.config.getTestData().existingUser;
  }

  /**
   * Get invalid user data
   */
  public getInvalidUserData() {
    return this.config.getTestData().invalidUser;
  }

  /**
   * Get valid login credentials (for existing user simulation)
   */
  public getValidLoginCredentials() {
    return {
      email: this.generateUniqueEmail('validuser'),
      password: 'ValidPass123!'
    };
  }
}

export const testDataManager = TestDataManager.getInstance();
