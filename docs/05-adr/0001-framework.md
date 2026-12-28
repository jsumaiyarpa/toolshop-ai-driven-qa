# ADR-001: Test Automation Framework Selection

- **Status:** Accepted
- **Date:** 2026-12-28
- **Decision area:** UI and API test automation

## 1. Context

The Toolshop QA project requires an automation framework capable of testing browser-based user workflows and API behavior. The framework should support reliable execution, reusable test code, debugging, and future CI integration.

The target application is:
- Web application: https://practicesoftwaretesting.com/
- API: https://api.practicesoftwaretesting.com

The selected framework must support both UI and API testing without requiring separate automation tools.

## 2. Decision

Use **Playwright with JavaScript** as the primary test automation framework.

Playwright will be used for:
- Browser-based functional and regression testing.
- Cross-browser testing where required.
- API testing through Playwright APIRequestContext.
- Test setup and teardown.
- Screenshots, traces, and failure diagnostics.
- Automated execution in CI.

## 3. Alternatives Considered

| Evaluation Criteria | Playwright | Cypress | Selenium |
|---|---|---|---|
| Browser automation | Supported | Supported | Supported |
| API testing | Built-in APIRequestContext | Supported through requests and plugins | Requires additional libraries |
| Browser coverage | Chromium, Firefox, WebKit | Primarily Chromium-based, with additional browser support | Broad browser support |
| Auto-waiting | Built-in | Built-in | Requires explicit waits and synchronization |
| Debugging support | Inspector, trace viewer, screenshots | Interactive runner, screenshots, videos | Browser and external debugging tools |
| Test language | JavaScript and others | JavaScript and TypeScript | Multiple languages |

### Alternative 1: Cypress

Cypress provides a developer-friendly testing experience and useful debugging features. However, Playwright provides a more unified approach to browser and API testing for this project.

### Alternative 2: Selenium

Selenium supports multiple languages and browsers. However, it generally requires more configuration and additional libraries for API testing.

## 4. Rationale

Playwright was selected because:
1. It supports both browser automation and API testing.
2. Its auto-waiting behavior helps reduce timing-related test failures.
3. It provides screenshots, traces, and debugging tools.
4. It supports Chromium, Firefox, and WebKit.
5. It can be integrated into CI workflows.

## 5. Consequences

### Positive consequences
- UI and API tests can share one automation ecosystem.
- Test failures can be investigated using traces and screenshots.
- Browser coverage can be expanded when needed.
- The framework supports automated CI execution.

### Trade-offs
- The team must learn Playwright-specific APIs and conventions.
- Browser binaries and dependencies must be maintained.
- Test code must be structured carefully to avoid flaky tests.

## 6. Implementation Guidelines

- Use JavaScript for automation scripts.
- Keep test specifications separate from reusable helpers.
- Use stable locators and assertions.
- Avoid fixed delays when Playwright's waiting mechanisms are available.
- Capture failure evidence where appropriate.
- Keep credentials and secrets outside source-controlled files.
