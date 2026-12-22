# Playwright TypeScript Automation Framework

An end-to-end test automation framework built using **Playwright and TypeScript**, covering UI automation, browser interactions, data-driven testing, Page Object Model (POM), visual regression testing, and automated test execution.

## Technologies & Tools

- **Playwright** - End-to-end browser automation
- **TypeScript** - Programming language
- **Node.js** - JavaScript runtime
- **Visual Studio Code** - Development environment
- **Git & GitHub** - Version control and source code management
- **GitHub Actions** - CI/CD automation
- **Excel, CSV & JSON** - Test data management

## Project Structure

```text
playwright-typescript-automation/
│
├── .github/
│   └── workflows/
│       └── playwright.yml
│
├── src/
│   ├── pages/
│   │   ├── HomePage.ts
│   │   ├── PlaylistPage.ts
│   │   └── ResultPage.ts
│   │
│   └── utils/
│       └── ExcelHelper.ts
│
├── test-data/
│   └── qa/
│       ├── TestData.xlsx
│       ├── testdata.csv
│       └── testdata.json
│
├── tests/
│   ├── Chapter01/
│   ├── Chapter02/
│   ├── Chapter03/
│   ├── Chapter04/
│   ├── Chapter05/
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

### 2. Browser Interactions
- Dropdown lists
- Checkboxes and radio buttons
- Mouse and keyboard actions
- Iframes and drag-and-drop
- Alerts and popups
- Date picker interactions

### 3. Test Organization & Execution
- Hooks and annotations
- Test grouping
- Tags and filtering
- Test retries
- Parameterized testing
- Test timeouts
- Rerunning failed tests

### 4. Assertions & Validation
- Hard assertions
- Soft assertions
- Text content validation
- Attribute validation
- Iterating through web elements

### 5. Advanced Testing
- Browser context management
- Screenshot capture
- Visual regression testing
- Test reporting

### 6. Data-Driven Testing
- JSON-based test data
- CSV-based test data
- Excel-based test data
- Environment variable configuration

### 7. Page Object Model (POM)
- Reusable page classes
- Separation of test logic and page interactions
- Improved maintainability and code reusability

### 8. CI/CD Integration
- GitHub Actions workflow
- Automated Playwright test execution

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

Some tests require environment variables.

Create a `.env` file in the project root and configure the required variables.

Example:

```env
SEARCH_KEYWORDS=Playwright tester talk
```

Keep your `.env` file private. Do not commit credentials, tokens, or other sensitive information to GitHub.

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

Run tests in debug mode:

```bash
npx playwright test --debug
```

Run tests using a specific browser:

```bash
npx playwright test --project=chromium
```

View the HTML test report:

```bash
npx playwright show-report
```

## Version Control

This project uses Git for version control.

```bash
git add .
git commit -m "Updated automation tests"
git push
```

## Author

**Dinusha Gunathilaka**

QA Automation Engineer | SDET

GitHub: [@dinushacg](https://github.com/dinushacg)

---

*This repository is a continuous learning and hands-on automation project focused on building maintainable, scalable, and reliable end-to-end test automation solutions using Playwright and TypeScript.*
