export interface ITestConfig {
  networkLogs: boolean;
  consoleLogs: boolean;
  scriptLogs: boolean;
  screenRecording: boolean;
  screenshots: boolean;
  parallelTesting: boolean;
  maxThreads: number;
  baseUrl: string;
  timeout: number;
  retries: number;
  browserWidth: number;  
  browserHeight: number; 

}

export class TestConfig implements ITestConfig {
  public readonly networkLogs: boolean;
  public readonly consoleLogs: boolean;
  public readonly scriptLogs: boolean;
  public readonly screenRecording: boolean;
  public readonly screenshots: boolean;
  public readonly parallelTesting: boolean;
  public readonly maxThreads: number;
  public readonly baseUrl: string;
  public readonly timeout: number;
  public readonly retries: number;
  public readonly browserWidth: number;
  public readonly browserHeight: number;

  constructor() {
    // Load from environment variables or use defaults
    this.networkLogs = true;
    this.consoleLogs = true;
    this.scriptLogs = true;
    this.screenRecording = false;
    this.screenshots = true;
    this.parallelTesting = false;
    this.maxThreads = 1;
    this.baseUrl = 'https://automationexercise.com';
    this.timeout = 60000;
    this.retries = 1;
    this.browserWidth = 1920;
    this.browserHeight = 1080;

  }

  /**
   * Get test data configuration
   */
  public getTestData() {
    return {
      validUser: {
        name: 'Naveen Kumar',
        email: `testuser${Date.now()}@example.com`,
        password: 'SecurePass123!',
        firstName: 'Naveen',
        lastName: 'Kumar',
        company: 'Test Company',
        address1: '123 Test Street',
        address2: 'Apt 456',
        country: 'India',
        state: 'California',
        city: 'Los Angeles',
        zipcode: '90210',
        mobileNumber: '+1234567890'
      },
      existingUser: {
        name: 'Existing User',
        email: 'existing@example.com',
        password: 'ExistingPass123!'
      },
      invalidUser: {
        email: 'invalid@test.com',
        password: 'wrongpassword'
      }
    };
  }
}
