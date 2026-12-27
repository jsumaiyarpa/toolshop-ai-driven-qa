
# AI Agent Instructions - Toolshop QA Project

## Project Overview
This repository contains an AI-driven Quality Assurance project for the Toolshop application.

The project uses AI assistance for requirements analysis, software design review, test planning, test case generation, automation development, defect analysis, and QA documentation.

## Technology Stack
- Language: JavaScript
- Runtime: Node.js
- Package manager: npm
- UI automation: Playwright
- API testing: Playwright API testing
- Accessibility testing: axe-core
- CI/CD: GitHub Actions
- Version control: Git and GitHub

## AI Usage Rules
1. Use ChatGPT as the AI assistant for this project.
2. Record significant AI-assisted work in `docs/00-ai-usage-log.md`.
3. Independently review AI-generated requirements, designs, test cases, code, and reports.
4. Record AI review findings and decisions in `docs/00-ai-review-log.md`.
5. Never accept AI-generated output without verification.
6. Never fabricate test results, defects, screenshots, application behavior, or evidence.
7. Clearly identify assumptions and unresolved questions.
8. Preserve traceability between requirements, test cases, automation tests, and defects.

## Quality Rules
- Requirements must be clear, measurable, testable, and uniquely identified.
- Test cases must include preconditions, steps, test data, and expected results.
- Automation must be maintainable and reusable.
- Tests must not depend on execution order.
- Test data must be isolated where necessary.
- Defects must include reproducible steps and actual versus expected results.
- Every Priority 1 requirement must be covered in the traceability matrix.

## Security Rules
- Never commit `.env` files, passwords, access tokens, API keys, or other secrets.
- Use `.env.example` for placeholder configuration.
- Do not expose credentials in screenshots, logs, reports, or documentation.
- Review Git changes before committing.

## Documentation Rules
- Store reusable AI prompts in `docs/prompts/`.
- Store independent reviewer prompts in `docs/reviewer/`.
- Keep documentation consistent with the actual application and observed behavior.
- Use meaningful Git commits for completed assignment tasks.

## Working Principles
- Work incrementally, one assignment task at a time.
- Do not mark a task complete until its deliverables have been checked.
- Distinguish verified facts from assumptions.
- Explain important technical decisions and their rationale.


## Application Under Test

- Application: Toolshop
- Application UI: https://practicesoftwaretesting.com/
- API documentation: https://api.practicesoftwaretesting.com/docs/api-docs.json
- Application type: E-commerce web application
- Main areas: Products, categories, shopping cart, checkout, user accounts, and administration.

## Coding Rules

1. Use JavaScript for automation code.
2. Use Playwright for UI and API automation.
3. Use async/await consistently.
4. Use reusable functions, fixtures, and page objects where appropriate.
5. Keep test data separate from test logic.
6. Use meaningful test names and descriptive assertions.
7. Avoid hardcoded credentials and sensitive information.
8. Avoid unnecessary fixed waits; use Playwright's auto-waiting and explicit conditions.
9. Keep tests independent and repeatable.
10. Follow the existing project structure and naming conventions.

## API Documentation Rules

1. Use the official OpenAPI documentation as the source of truth.
2. Never invent endpoints, HTTP methods, request parameters, response fields, or authentication behavior.
3. Verify endpoints against the OpenAPI specification or observed application behavior.
4. If an endpoint cannot be verified, label it as [VERIFY].
5. Record discrepancies between documentation and observed behavior.
6. Never assume an API operation succeeds without checking its response.
