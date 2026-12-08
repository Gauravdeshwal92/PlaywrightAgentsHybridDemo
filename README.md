# Playwright Hybrid Demo

A Playwright test automation framework for an EventHub-style web application. It combines UI tests, API mocks, authentication setup, fixtures, and page objects.

## Prerequisites

- Node.js 18 or later
- npm
- Browser binaries for Playwright

## Installation

```bash
npm install
npx playwright install
```

## Environment Configuration

Create a `.env` file in the project root:

```dotenv
BASE_URL=https://your-eventhub-site.example
USER_NAME=qa@example.com
PASSWORD=your-password
login_api_url=https://your-api.example/login
```

All variables are required. `BASE_URL`, `USER_NAME`, `PASSWORD`, and `login_api_url` are read by [config/environment.ts](config/environment.ts). Event booking test data is read from [testData/sit1.json](testData/sit1.json).

## Running Tests

Shortcut scripts are available through `package.json`:

```bash
npm test
npm run test:chromium
npm run test:firefox
npm run test:webkit
npm run test:setup
npm run test:navigation
npm run test:headed
npm run test:debug
npm run show-report
```

Run the complete suite directly:

```bash
npx playwright test
```

Run the Chromium project:

```bash
npx playwright test --project=chromium
```

Run Firefox or WebKit:

```bash
npx playwright test --project=firefox
npx playwright test --project=webkit
```

Run a specific test file:

```bash
npx playwright test tests/loginTest.spec.ts
npx playwright test tests/registerTest.spec.ts
npx playwright test tests/bookEventE2ETest.spec.ts
npx playwright test tests/home-navigation.spec.ts
npx playwright test tests/navigation-links.spec.ts
npx playwright test tests/event-search.spec.ts
npx playwright test tests/event-filters.spec.ts
```

Run the navigation and event discovery coverage together:

```bash
npx playwright test tests/home-navigation.spec.ts tests/navigation-links.spec.ts tests/event-search.spec.ts tests/event-filters.spec.ts --project=chromium
```

Run tests with the `@api` tag:

```bash
npx playwright test --grep @api
```

Run headed or debug mode:

```bash
npx playwright test --headed
npx playwright test --debug
```

Open the HTML report:

```bash
npx playwright show-report
```

## Authentication Setup

The `setup` project uses [auth/auth.setup.ts](auth/auth.setup.ts) to call `login_api_url`, extract the returned token, store it in browser local storage, and generate [auth/auth.setup.json](auth/auth.setup.json).

The generated storage state is applied to the Chromium project. Run setup explicitly if needed:

```bash
npx playwright test --project=setup
```

## Project Structure

```text
auth/                 Authentication setup and generated storage state
config/               Environment variable loading
fixtures/             Shared Playwright fixtures and page object setup
pages/                Page object classes
playwright-report/    Generated HTML report
testData/             Static test data for environments and events
spec/                 Playwright test plan documentation
tests/                Playwright test specifications
utils/                API mock helpers
auth.setup.ts         Authentication setup entry point
playwright.config.ts  Playwright projects and runner configuration
tsconfig.json         TypeScript compiler configuration
```

## TypeScript Configuration

The project uses [tsconfig.json](tsconfig.json) with:

- `ES2020` as the JavaScript output target
- NodeNext module and module resolution
- Node.js types enabled
- Strict type checking
- ES module interoperability
- JSON module resolution
- Skip type checking of dependency declaration files

The TypeScript config includes all `*.ts` files in the workspace, including Playwright specs, fixtures, page objects, configuration, and setup files.

## Playwright Agents

This project can use the Playwright test agents during test development:

- **Test Planner**: Creates a comprehensive test plan from live application behavior. Plans are stored in `spec/test.plan.md`.
- **Test Generator**: Generates Playwright test cases for planned scenarios using `tests/seed.spec.ts` as the seed file.
- **Test Healer**: Runs failing tests, inspects DOM snapshots and error context, repairs broken locators or timing issues, and reruns until the tests pass.

These agents work with Playwright MCP/browser tooling and complement the normal `npx playwright test` workflow.

## Test Coverage

The test suite includes coverage for:

- Authenticated home page, header navigation, and My Bookings routing
- Footer application routes and external academy/hiring links
- Event title and venue search
- Event category and city filtering
- Login, registration, booking, and API-mocked flows

The corresponding scenarios are documented in [spec/test.plan.md](spec/test.plan.md).

## Framework Features

- Page Object Model coverage for login, registration, home, and confirmation pages
- Authenticated home and primary navigation coverage
- Footer, local route, and external link coverage
- Event title/venue search and category/city filter coverage
- Shared fixtures for page objects and API mocks
- API setup and mocked API responses
- Desktop browser projects for Chromium, Firefox, and WebKit
- Authentication storage state for Chromium tests
- Parallel execution: two workers locally and one worker in CI
- Automatic retries in CI
- Screenshots on failure and traces on the first retry
- HTML test reporting

## CI Behavior

In CI, Playwright enables `forbidOnly`, uses two retries, and limits the worker count to one. The standard HTML report is written to `playwright-report/` and trace/screenshot output is written to `test-results/`.
