# Toolshop - Full AI-Driven QA Project

A software quality assurance project for the Toolshop web application, developed as part of Module 18 using AI-assisted testing techniques and Playwright automation.

## Project Information

| Item | Details |
|---|---|
| Project | Toolshop |
| Assignment | Module 18 - Full AI-Driven QA Project |
| Selected Option | Option A |
| Automation | Playwright |
| Language | JavaScript |
| Main Branch | `main` |
| Completion Branch | `module18-completion` |

## Application Under Test

- Normal application: https://practicesoftwaretesting.com/
- Buggy application: https://with-bugs.practicesoftwaretesting.com/
- API documentation: https://api.practicesoftwaretesting.com/docs/api-docs.json

## Project Objectives

- Analyze and document application requirements.
- Develop Gherkin acceptance scenarios.
- Design functional, negative, boundary, API, and non-functional test cases.
- Apply AI-assisted test generation and review.
- Automate application tests using Playwright.
- Perform exploratory testing and record defects.
- Maintain requirement-to-test traceability.
- Execute tests locally and through GitHub Actions.

## Repository Structure

The following is a representative structure. Verify actual filenames and folders in the repository before treating it as a complete inventory.

```text
toolshop-ai-driven-qa/
├── docs/
│   ├── evidence/
│   ├── prompts/
│   ├── test-cases/
│   ├── 00-ai-usage-log.md
│   ├── 00-ai-review-log.md
│   ├── 01-srs.md
│   ├── 11-execution-report.md
│   ├── 12-defect-summary.md
│   ├── 13-traceability.md
│   └── 14-test-summary.md
├── features/
├── tests/
├── .github/
│   └── workflows/
├── .gitignore
├── package.json
└── playwright.config.js
```

## Test Automation

The project uses Playwright for browser and API-related automation.

Install dependencies:

```bash
npm install
```

Install Playwright browsers if required:

```bash
npx playwright install
```

Run the test suite:

```bash
npx playwright test
```

Run with the HTML reporter:

```bash
npx playwright test --reporter=html
```

View the HTML report:

```bash
npx playwright show-report
```

Confirm available npm scripts in `package.json` before using any project-specific command.

## AI-Assisted QA

AI assistance is documented in:

- `docs/00-ai-usage-log.md`
- `docs/00-ai-review-log.md`
- `docs/prompts/`

AI-generated outputs are subject to human review. Unsupported assumptions must be marked for verification, and test assertions must not be weakened to force passing results.

## Known Defects

The current handoff records 11 exploratory/API observations, including:

- Catalogue sorting and price filtering issues.
- Product details action layout and quantity-control issues.
- Incorrect home route content.
- Favourite creation inconsistency.
- Registration input validation issues.
- Customer dropdown data issue.
- Registration API accepting malformed email with HTTP 201.

See `docs/12-defect-summary.md` for the detailed inventory.

## Execution Status

Three local Playwright runs have been recorded:

| Run | Passed | Failed |
|---|---:|---:|
| 1 | 25 | 1 |
| 2 | 21 | 5 |
| 3 | 24 | 2 |

The test suite has not demonstrated consistent passing results. Refer to `docs/11-execution-report.md` for the execution details and outstanding issues.

## Security

- Local environment variables are stored in `.env`.
- Never commit passwords, tokens, or other secrets.
- Do not include sensitive values in test reports, screenshots, prompts, or logs.
- Do not weaken assertions to make CI pass.

## Project Status

**In progress - final assignment coverage, traceability, automation stabilization, and CI verification remain to be confirmed.**