# Automation Exercise – Playwright BDD Regression Suite

![Playwright Tests](https://github.com/nhu-pnp/ae-bdd/actions/workflows/main.yml/badge.svg)

Automated regression suite for the [Automation Exercise](https://automationexercise.com) demo e-commerce site, built with **Playwright**, **playwright-bdd (Cucumber/Gherkin)** and **TypeScript**.

Each scenario is traced to a manual test case in **Squash TM**, so every automated test maps back to a documented test case with matching steps.

ss

## Tech stack

| Area            | Tools                                                             |
| --------------- | ----------------------------------------------------------------- |
| Test runner     | Playwright Test                                                   |
| BDD             | playwright-bdd, Gherkin feature files                             |
| Language        | TypeScript                                                        |
| Design pattern  | Page Object Model + page components                               |
| Test data setup | Playwright API requests (account creation via API)                |
| CI              | GitHub Actions (PR, push, nightly schedule, manual run)           |
| Reporting       | Playwright HTML report, traces, screenshots and videos on failure |
| Code quality    | TypeScript type check, Prettier                                   |

## Test coverage

| Module   | Squash TC    | Scenario                                                    |
| -------- | ------------ | ----------------------------------------------------------- |
| Home     | –            | Home page is visible (smoke)                                |
| Register | TC-58, TC-61 | Sign up a new user; signup form default values              |
| Register | TC-59        | Signup is blocked when name/email is empty                  |
| Register | TC-62        | Password field is masked                                    |
| Login    | TC-154       | Login succeeds with valid credentials                       |
| Login    | TC-158       | Login fails with an unregistered email                      |
| Product  | TC-171       | Search returns products matching the keyword                |
| Cart     | TC-184       | Add products to cart with correct price, quantity and total |
| Cart     | TC-188       | Product quantity is kept in the cart                        |
| Cart     | TC-191       | Remove a product from the cart                              |
| Checkout | TC-198       | Registered user places an order end to end                  |

### Example scenario

```gherkin
@TC-SQUASH-198 @regression
Scenario: Verify registered user can place an order
  Given a registered user is logged in
  And cart contains "Blue Top"
  When user opens the Cart page and clicks Proceed To Checkout
  Then Address Details and Review Your Order are displayed
  And Review Your Order contains "Blue Top"
  When user enters a comment and clicks Place Order
  And user enters Name on Card, Card Number, CVC, Expiration month and year with test data
  And user clicks Pay and Confirm Order
  Then "ORDER PLACED!" and the order success message are displayed
```

## Project structure

```
tests/
├── features/     # Gherkin feature files, grouped by module (cart, checkout, login, product, register)
├── steps/        # Step definitions
├── pages/        # Page Objects (+ components/ for shared UI parts)
├── data/         # Test data builders
└── support/      # BDD fixtures, hooks, world, API helpers
docs/
└── coding-standards.md
.github/workflows/main.yml   # CI pipeline
playwright.config.ts
```

## Key design decisions

- **Traceability:** every scenario is tagged with its Squash TM ID (e.g. `@TC-SQUASH-198`), and its steps follow the manual test case step by step.
- **Fast, stable preconditions:** registered-user accounts are created through the site's API instead of the signup UI. The helper checks the `responseCode` in the response body (the API always returns HTTP 200) and fails with a clear message if the site returns HTML instead of JSON.
- **Tag-based runs:** `@smoke` for quick checks on every PR/push, `@regression` for the full suite.
- **Fail early on missing steps:** `missingSteps: 'fail-on-gen'` stops the run if a Gherkin step has no definition.
- **Debuggable failures:** traces are always recorded; screenshots and videos are kept on failure.

## Getting started

Requirements: Node.js 22+

```bash
npm ci
npx playwright install chromium
```

Optional: copy `.env.example` to `.env` to change the default tag.

## Running tests

| Command                   | Purpose                                   |
| ------------------------- | ----------------------------------------- |
| `npm test`                | Generate tests from features and run them |
| `npm run test:smoke`      | Run `@smoke` scenarios                    |
| `npm run test:regression` | Run the full `@regression` suite          |
| `npm run test:headed`     | Run with a visible browser                |
| `npm run test:ui`         | Open Playwright UI mode                   |
| `npm run report`          | Open the latest HTML report               |
| `npm run check`           | Type check, format check and list tests   |

## CI pipeline

GitHub Actions runs on:

- **Pull request / push to main:** `@smoke` scenarios
- **Nightly schedule:** full `@regression` suite
- **Manual run:** choose the tag to run from the Actions tab

Each run performs a type check and format check, runs the tests on Chromium, and uploads the HTML report as an artifact (plus traces and videos when a test fails).

## Author

**Nhu Pham** – QA Engineer (ISTQB CTFL)
Manual + automation testing for Web, Mobile and API.
