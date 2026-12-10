# Architecture Documentation

## Purpose

This framework provides a reusable Playwright structure for testing an EventHub-style web application. It separates page behavior, shared test setup, configuration, authentication, test data, API isolation, and reporting.

## Recommended Structure

```text
auth/                 Authentication setup and browser storage state
config/               Environment and test configuration
fixtures/             Shared Playwright test fixtures
pages/                Page Object Model classes
spec/                 Test plan documentation
specs/                Page snapshots and live specifications
testData/             Static test data and mock payloads
tests/                Executable Play specifications
utils/                Shared helpers and API mocks
playwright.config.ts  Runner, project, and reporting configuration
package.json          Scripts and dependencies
tsconfig.json         Strict TypeScript configuration
```

Each directory should have one responsibility. Avoid placing selectors, environment setup, or reusable fixtures directly inside specifications.

## Architectural Flow

```text
Playwright configuration
        |
        v
Authentication setup --> Browser storage state
        |                        |
        v                        v
Test fixtures --> Page objects --> Application
        |
        +--> API mocks / test data
        |
        v
Assertions and reports
```

A specification describes the scenario. A fixture supplies dependencies. A page object owns UI interaction. Configuration controls environment and execution. Helpers provide isolated setup or API behavior.

## Page Object Standard

Create one class per functional page or screen in `pages/`:

- Keep locators as class properties.
- Keep navigation and repeated user actions as methods.
- Accept a Playwright `Page` through the constructor.
- Do not place test assertions inside page objects.
- Prefer stable roles and test IDs over CSS or XPath selectors.

## Fixture Standard

`fixtures/fixtures.ts` is the dependency composition layer.

- Extend Playwright's base test once.
- Register page objects and helpers as named fixtures.
- Return fully initialized objects to specifications.
- Use fixtures only for setup that is reused across tests.
- Import `test` and `expect` from this fixture module in specifications.

## Test Standard

Store executable specifications in `tests/`.

- Name files by behavior or workflow.
- Keep tests independent and capable of parallel execution.
- Use fixture dependencies instead of manually constructing page objects.
- Keep assertions behavior-focused.
- Use API mocks when backend state would make a UI scenario unstable.
- Use the authentication setup instead of repeating login setup in every test.

## Configuration Standard

Keep runner-level configuration in `playwright.config.ts`:

- Set `testDir` to `./tests`.
- Enable parallel execution for independent tests.
- Define desktop browser projects for Chromium, Firefox, and WebKit.
- Add authentication setup as a project dependency.
- Configure retries and worker limits by environment.
- Capture screenshots on failure and traces on the first retry.
- Keep HTML reporting centralized.

Keep environment-specific values out of specifications. `config/environment.ts` should validate required variables and expose a typed configuration object.

Static test data should live in `testData/` and be imported through configuration or directly by specifications when appropriate.

## Authentication Standard

Authentication setup should be isolated under `auth/`:

1. Send login credentials through Playwright's API request context.
2. Validate the response.
3. Store the returned token in browser local storage.
4. Persist browser storage state for dependent projects.

Browser projects then reuse the storage state. This gives all browser suites the same authenticated session without UI login repeated in each test.

## API Isolation Standard

Keep route mocking in `utils/` and reusable mock payloads in `testData/`.

Mock external or unstable branches when UI behavior can be validated independently of backend state. Do not mock the entire application unless isolation is part of the scenario. Route handlers should fulfill explicit HTTP status, content type, and JSON response values.

## Dependency Rules

```text
tests -> fixtures -> pages / utils / config
fixtures -> Playwright Page API
pages -> Playwright locators and actions
config -> environment variables and static data
auth -> config and Playwright request/browser APIs
```

Lower-level modules must not depend on specifications. Tests may compose higher-level fixtures and page objects, but page objects should not import test files.

## Execution and Reporting

Expose common execution paths through `package.json` scripts:

- Complete suite
- Individual browser projects
- Focused workflow suites
- Authentication setup
- Headed and debug execution
- HTML report viewing

The framework produces the HTML report in `playwright-report/` and failure artifacts in `test-results/`. Screenshots and traces are execution evidence, not source files.

## Adding a New Feature

1. Add environment or static data requirements under `config/` or `testData/`.
2. Create the owning page object under `pages/`.
3. Register reusable page objects or helpers in `fixtures/fixtures.ts`.
4. Add route mocks under `utils/` for isolated API scenarios.
5. Add behavior-focused specifications under `tests/`.
6. Run the focused browser project, then the complete suite.

## Maintaining the Framework

- Centralize selectors in page objects.
- Centralize environment and execution settings.
- Reuse authenticated state.
- Keep specifications independent and readable.
- Prefer behavior methods over raw locator chains.
- Remove obsolete storage state or generated reports from source changes when they are not intentional outputs.
