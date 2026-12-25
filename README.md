# Playwright TypeScript Automation Framework

An end-to-end test automation framework built using **Playwright and TypeScript**, covering UI automation, API testing, browser interactions, data-driven testing, Page Object Model (POM), custom fixtures, API mocking, visual regression testing, and automated test execution.

The framework focuses on building reusable, maintainable, scalable, and reliable test automation solutions following industry best practices.

## Technologies & Tools

- **Playwright** - UI and API test automation
- **TypeScript** - Programming language
- **Node.js** - JavaScript runtime
- **Playwright APIRequestContext** - API automation
- **Playwright Fixtures** - Reusable test setup and dependency management
- **Page Object Model (POM)** - Test architecture and maintainability
- **Excel, CSV & JSON** - Test data management
- **dotenv** - Environment variable management
- **Allure Reports** - Test execution reporting
- **Visual Studio Code** - Development environment
- **Git & GitHub** - Version control and source code management
- **GitHub Actions** - CI/CD automation

## Project Structure

```text
playwright-typescript-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── src/
│   ├── fixture/
│   │   └── TestFixture.ts
│   │
│   ├── interface/
│   │   └── BookingAPI.interface.ts
│   │
│   ├── pages/
│   │   ├── HomePage.ts
│   │   ├── PlaylistPage.ts
│   │   └── ResultPage.ts
│   │
│   └── utils/
│       ├── ExcelHelper.ts
│       └── APIHelper.ts
│
├── test-data/
│   ├── dev/
│   ├── qa/
│   └── api_requests/
│
├── har/
│   └── fruits.har
│
├── tests/
│   ├── Chapter01/
│   ├── Chapter02/
│   ├── Chapter03/
│   ├── Chapter04/
│   ├── Chapter05/
│   ├── Chapter06/
│   └── example.spec.ts
│
├── .gitignore
├── package.json
├── package-lock.json
├── playwright.config.ts
└── tsconfig.json
```

## Automation Coverage

### 1. Playwright Fundamentals

- Recording tests using Playwright Codegen
- Writing and executing test cases
- Browser and page interactions
- Locators and element identification
- Browser navigation and page handling

### 2. Browser Interactions

- Dropdown lists
- Checkboxes and radio buttons
- Mouse and keyboard actions
- Iframes and drag-and-drop
- Alerts and popups
- Date picker interactions
- Handling multiple browser tabs and windows

### 3. Test Organization & Execution

- Hooks and annotations
- Test grouping
- Tags and filtering
- Test retries
- Parameterized testing
- Test timeouts
- Rerunning failed tests
- Parallel test execution

### 4. Assertions & Validation

- Hard assertions
- Soft assertions
- Text content validation
- Attribute validation
- Iterating through web elements
- Page title and URL validation

### 5. Advanced Browser Testing

- Browser context management
- Screenshot capture
- Visual regression testing
- Test reporting
- Browser configuration and execution

### 6. Data-Driven Testing

- JSON-based test data
- CSV-based test data
- Excel-based test data
- Dynamic test data handling
- Environment-specific test data
- Environment variable configuration

### 7. Page Object Model (POM)

- Reusable page classes
- Separation of test logic and page interactions
- Page Object Model implementation
- Optimized POM design
- Improved maintainability and code reusability

### 8. Playwright Fixtures

- Custom test fixtures
- Reusable browser and page setup
- Fixture dependency management
- Extending Playwright's test functionality
- Integrating fixtures with Page Object Model
- Reducing repetitive test setup and initialization

### 9. API Automation Testing

- GET, POST, PUT, PATCH and DELETE requests
- Static and dynamic API requests
- Type-safe API request handling
- API response validation
- Status code and response body validation
- Query parameter handling
- Authentication and token handling
- API request and response management
- API mocking and response interception
- HAR-based API mocking

### 10. Environment-Based Test Execution

- Environment-specific test execution
- Development and QA environments
- Environment variable configuration
- Environment-specific test data
- Centralized environment configuration
- Secure configuration management

### 11. API Mocking & Network Interception

- Mocking API requests
- Mocking API responses
- Intercepting network requests
- Modifying API responses
- Replaying API interactions using HAR files

### 12. CI/CD Integration

- GitHub Actions workflow
- Automated Playwright test execution
- Continuous integration
- Automated test execution through GitHub Actions

## Prerequisites

Make sure the following tools are installed:

- [Node.js](https://nodejs.org/)
- [Visual Studio Code](https://code.visualstudio.com/)
- [Git](https://git-scm.com/)
- [GitHub account](https://github.com/)

## Installation

Clone the repository:

```bash
git clone https://github.com/dinushacg/playwright-typescript-automation.git
```

Navigate to the project directory:

```bash
cd playwright-typescript-automation
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## Environment Configuration

Some tests require environment variables and environment-specific test data.

Create a `.env` file in the project root and configure the required variables.

Example:

```env
SEARCH_KEYWORDS=Playwright tester talk
```

Keep your `.env` file private. Do not commit credentials, tokens, passwords, or other sensitive information to GitHub.

For environment-specific execution, configure the required environment variables and test data for the respective environments.

## Running Tests

Run all tests:

```bash
npx playwright test
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Run a specific test file:

```bash
npx playwright test tests/Chapter05/05_PageObjectModel_Test.spec.ts
```

Run Chapter 05 UI automation tests:

```bash
npx playwright test tests/Chapter05/
```

Run Chapter 06 API automation tests:

```bash
npx playwright test tests/Chapter06/
```

Run tests in debug mode:

```bash
npx playwright test --debug
```

Run tests using a specific browser:

```bash
npx playwright test --project=chromium
```

Run tests using a specific environment (if configured):

```bash
$env:ENV="qa"
npx playwright test
```

View the HTML test report:

```bash
npx playwright show-report
```

## Test Reporting

The framework supports Playwright's built-in HTML reporting and Allure reporting.

View the Playwright HTML report:

```bash
npx playwright show-report
```

Generate and view the Allure report (if configured):

```bash
npx allure generate allure-results --clean -o allure-report
npx allure open allure-report
```

## Version Control

This project uses Git and GitHub for version control and source code management.

Common Git commands:

```bash
git add .
git commit -m "Update automation framework"
git push origin main
```

## CI/CD Integration

GitHub Actions is used to automate Playwright test execution through a configured workflow.

Workflow location:

```text
.github/workflows/playwright.yml
```

The workflow can be used to execute automated tests as part of the continuous integration process.

## Author

**Dinusha Gunathilaka**

QA Automation Engineer | SDET

GitHub: [@dinushacg](https://github.com/dinushacg)

Repository: [Playwright TypeScript Automation Framework](https://github.com/dinushacg/playwright-typescript-automation)

---

*This repository is a continuous learning and hands-on automation project focused on building maintainable, scalable, and reliable UI and API test automation solutions using Playwright and TypeScript.*
