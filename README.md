# Toolshop - Full AI-Driven QA Project

[![Playwright QA Tests](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/actions/workflows/tests.yml/badge.svg?branch=main)](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/actions/workflows/tests.yml)

A comprehensive AI-assisted Quality Assurance project for the Toolshop web application, developed as part of Module 18 using Playwright automation and JavaScript.

## Project Information

| Item | Details |
|---|---|
| Project | Toolshop |
| Assignment | Module 18 - Full AI-Driven QA Project |
| Selected Option | Option A |
| Automation Framework | Playwright |
| Programming Language | JavaScript |
| AI Tool | ChatGPT |
| AI Model | GPT-6 |
| Main Branch | `main` |

## Application Under Test

- **Normal application:** https://practicesoftwaretesting.com/
- **Buggy application:** https://with-bugs.practicesoftwaretesting.com/
- **API documentation:** https://api.practicesoftwaretesting.com/docs/api-docs.json

## Project Objectives

- Analyze and document software requirements.
- Develop Gherkin-based acceptance scenarios.
- Design functional, negative, boundary, API, and non-functional test cases.
- Apply AI-assisted test generation and review.
- Automate UI and API tests using Playwright.
- Perform exploratory testing and document defects.
- Maintain requirement-to-test traceability.
- Execute tests locally and through GitHub Actions.
- Review AI-generated outputs and validate test assertions through human review.

## Repository Structure

```text
toolshop-ai-driven-qa/
├── .github/
│   └── workflows/
├── docs/
│   ├── 05-adr/
│   ├── 09-acceptance/
│   ├── compliance/
│   ├── defect-reports/
│   ├── evidence/
│   ├── prompts/
│   ├── requirements/
│   ├── test-cases/
│   ├── test-plan/
│   ├── test-strategy/
│   ├── 00-ai-review-log.md
│   ├── 00-ai-usage-log.md
│   ├── 01-srs.md
│   ├── 02-architecture.md
│   ├── 11-execution-report.md
│   ├── 12-defect-summary.md
│   ├── 13-traceability.md
│   └── 14-test-summary.md
├── features/
├── src/
├── tests/
├── .env.example
├── .gitignore
├── package.json
└── playwright.config.js
```

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Test automation language |
| Playwright | UI and API automation |
| Node.js | JavaScript runtime |
| Git and GitHub | Version control and project hosting |
| GitHub Actions | Continuous Integration |
| ChatGPT (GPT-6) | AI-assisted QA analysis, test design, and review |

## Installation and Setup

### Prerequisites

- Node.js and npm
- Git
- A GitHub account
- Access to the Toolshop application and API

### 1. Clone the repository

```bash
git clone https://github.com/jsumaiyarpa/toolshop-ai-driven-qa.git
cd toolshop-ai-driven-qa
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local `.env` file using `.env.example` as a reference.

Configure the required application URLs and test credentials:

```env
BASE_URL=https://practicesoftwaretesting.com
API_BASE_URL=https://api.practicesoftwaretesting.com
```

Add the required test and admin credentials locally. Never commit the `.env` file or expose credentials in logs or screenshots.

### 4. Install Playwright browsers

```bash
npx playwright install
```

## Running Tests

Run the complete test suite:

```bash
npx playwright test
```

Run UI tests:

```bash
npx playwright test tests/ui
```

Run API tests:

```bash
npx playwright test tests/api
```

Run tests in Chromium:

```bash
npx playwright test --project=chromium
```

Generate and view the HTML report:

```bash
npx playwright show-report
```

## AI-Assisted QA Process

ChatGPT (GPT-6) was used to support QA activities, including:

- Requirement analysis and clarification.
- Gherkin scenario development.
- Test-case generation and refinement.
- Test automation planning.
- Playwright test debugging.
- Defect analysis and documentation.
- Traceability and documentation review.

All AI-generated outputs were reviewed against project requirements and available application behavior. Test assertions were not weakened simply to obtain passing results.

AI usage and review records:

- `docs/00-ai-usage-log.md`
- `docs/00-ai-review-log.md`
- `docs/prompts/`

## Known Defects

The project currently documents 11 exploratory/API defect observations.

Examples include:

- Incorrect catalogue sorting.
- Price range filtering issues.
- Product details action layout problems.
- Quantity control failures.
- Incorrect home route content.
- Inconsistent favourite creation.
- Registration validation issues.
- Customer account dropdown data error.
- Malformed email accepted by the registration API.

The malformed email API issue is tracked as BUG-011 in GitHub Issue #1.

See `docs/12-defect-summary.md` for the full defect inventory and tracking details.

## Test Execution Status

The latest complete local Playwright execution recorded:

| Metric | Result |
|---|---:|
| Total Tests | 50 |
| Passed | 49 |
| Failed | 1 |
| Pass Rate | 98% |
| Duration | 57.8 seconds |
| Overall Result | Failed |

The remaining failure is TC-027, which identified that the registration API accepts a malformed email and returns HTTP 201 instead of the expected HTTP 422.

The project also has a GitHub Actions execution with 32 passed and 18 failed tests. CI environment access restrictions are under investigation.

For detailed historical and latest execution results, see `docs/11-execution-report.md`.

## Security

- Store local environment variables in `.env`.
- Keep `.env` excluded through `.gitignore`.
- Never commit passwords, access tokens, or other secrets.
- Do not expose sensitive values in reports, screenshots, prompts, or logs.
- Use `.env.example` only for variable names and placeholder values.

## Demo Video

**Demo video:** [To be added]

## Project Status

**In Progress**

The project includes requirements documentation, AI-assisted QA records, test automation, exploratory defect documentation, and execution reporting. Final test coverage, traceability verification, CI stabilization, and submission evidence remain subject to verification.
