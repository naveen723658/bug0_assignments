# Playwright TypeScript Automation Project

A comprehensive Playwright + TypeScript automation framework implementing the Page Object Model (POM) pattern with advanced reporting, logging, and CI/CD capabilities.

## 🚀 Features

- **Page Object Model (POM)**: Clean separation of locators, page objects, and test logic
- **TypeScript**: Full type safety and modern JavaScript features  
- **Comprehensive Logging**: Console, script, and network logging with artifacts
- **Advanced Reporting**: HTML reports + Allure reports with rich visualizations
- **Parallel Execution**: Configurable parallel testing with thread control
- **Auto-cleanup**: Artifact management and cleanup utilities

## 📋 Test Cases Implemented

This project automates the top 5 test cases from [AutomationExercise.com](https://automationexercise.com/test_cases):

1. **Register User** - Complete user registration flow
2. **Login User (Correct Credentials)** - Valid login scenario  
3. **Login User (Incorrect Credentials)** - Invalid login error handling
4. **Logout User** - User logout functionality
5. **Register User (Existing Email)** - Duplicate email error handling

## 🏗️ Project Structure

```
playwright-automation-project/

├── config/                     # Configuration files
│   └── test.config.ts
├── locators/                   # Element locators (separated from logic)
│   ├── home.locators.ts
│   ├── login.locators.ts
│   └── signup.locators.ts
├── pages/                      # Page Object Model classes
│   ├── base.page.ts
│   ├── home.page.ts
│   ├── login.page.ts
│   └── signup.page.ts
├── tests/                      # Test specifications
│   ├── test-case-1-register-user.spec.ts
│   ├── test-case-2-login-correct.spec.ts
│   ├── test-case-3-login-incorrect.spec.ts
│   ├── test-case-4-logout-user.spec.ts
│   └── test-case-5-existing-email.spec.ts
├── utils/                      # Utility classes
│   ├── global-setup.ts
│   ├── global-teardown.ts
│   ├── logger.util.ts
│   └── test-data.util.ts
├── test-results/              # Test artifacts (auto-generated)
│   ├── screenshots/
│   ├── videos/
│   ├── network-logs/
│   └── console-logs/
├── reports/                   # Test reports (auto-generated)
├── playwright.config.ts       # Main Playwright configuration
├── package.json
├── tsconfig.json
└── README.md
```

## ⚙️ Configuration

### Environment Variables

The framework supports comprehensive configuration via environment variables:

```bash
# Logging Configuration
NETWORK_LOGS=true          # Capture network traffic (HAR files)
CONSOLE_LOGS=true          # Capture browser console logs
SCRIPT_LOGS=true           # Capture script execution logs
SCREEN_RECORDING=true      # Record videos on failure
SCREENSHOTS=true           # Take screenshots on failure

# Execution Configuration
PARALLEL_TESTING=true      # Enable parallel test execution
MAX_THREADS=4              # Maximum number of parallel threads

# Application Configuration
BASE_URL=https://automationexercise.com
TIMEOUT=30000              # Default timeout in milliseconds
RETRIES=1                  # Number of retries on failure

# Environment
NODE_ENV=development       # Environment type
TEST_ENV=local             # Test environment identifier
```

### Configuration Files

1. **playwright.config.ts**: Main Playwright configuration
2. **config/test.config.ts**: Custom test configuration class
3. **.env.example**: Environment variable template

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/naveen723658/bug0_assignments.git
   cd dir
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Install Playwright browsers**:
   ```bash
   npm run install:browsers
   ```

4. **Set up environment variables**:
   ```bash
   cp .env.example .env
   # Edit .env file as needed
   ```

### Running Tests

#### Basic Commands

```bash
# Run all tests
npm test

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests with debug mode
npm run test:debug

# Run tests with UI mode
npm run test:ui

# Run tests for CI (generates all reports)
npm run test:ci
```

#### Advanced Execution Options

```bash
# Run specific test file
npx playwright test tests/test-case-1-register-user.spec.ts

# Run tests with specific browser
npx playwright test --project=chromium

# Run tests in parallel with custom thread count
npx playwright test --workers=2

# Run tests with custom configuration
PARALLEL_TESTING=false MAX_THREADS=1 npm test

# Run tests with tags
npx playwright test --grep "@smoke"
```

### Viewing Reports

#### HTML Report (Default)

```bash
# View latest HTML report
npm run test:report

# Or manually
npx playwright show-report
```

#### Allure Report (Enhanced)

```bash
# Generate and serve Allure report
npm run allure:serve

# Or step by step
npm run allure:generate
npx allure open allure-report
```

## 📊 Reporting & Artifacts

### Generated Artifacts

The framework automatically generates comprehensive artifacts:

**Test Reports**:
- `reports/html-report/`: Playwright HTML report
- `allure-report/`: Allure interactive report
- `reports/test-results.json`: Machine-readable test results

**Execution Artifacts**:
- `test-results/screenshots/`: Failure screenshots
- `test-results/videos/`: Test execution videos
- `test-results/network-logs/`: Network traffic logs (HAR files)
- `test-results/console-logs/`: Browser console logs
- `test-results/execution-summary.json`: Test run summary

### Artifact Management

```bash
# Clean all generated artifacts
npm run clean:artifacts

# Artifacts are automatically cleaned after 20 files in each directory
# (configured in global-teardown.ts)
```

## 🏷️ Test Tags

Tests are organized with comprehensive tags for filtering:

- `@smoke`: Critical functionality tests
- `@registration`: User registration tests  
- `@login`: User authentication tests
- `@logout`: User logout tests
- `@success`: Positive test scenarios
- `@failure`: Negative test scenarios
- `@warning`: Tests with potential issues

### Running Tests by Tags

```bash
# Run smoke tests only
npx playwright test --grep "@smoke"

# Run login-related tests
npx playwright test --grep "@login"

# Run failure scenarios
npx playwright test --grep "@failure"

# Exclude specific tags
npx playwright test --grep "^(?!.*@failure).*$"
```