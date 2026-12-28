# Toolshop QA Test Plan

## 1. Test Plan Overview

**Project:** Toolshop AI-Driven QA Project
**Application:** https://practicesoftwaretesting.com/
**Buggy Application:** https://with-bugs.practicesoftwaretesting.com/
**API Base URL:** https://api.practicesoftwaretesting.com
**Testing Type:** Web UI and REST API Testing
**Project Mode:** Individual QA Project
**Framework:** Playwright with JavaScript

This test plan defines the testing scope, objectives, approach, resources, responsibilities, schedule, test data, risks, execution criteria, and reporting activities for the Toolshop application.

The normal application will be used for functional verification. The buggy application will be used for identifying and documenting intentionally introduced defects.

## 2. Test Objectives

- Verify major application workflows across different user roles.
- Validate product browsing, searching, filtering, sorting, and product details.
- Test shopping cart operations and checkout workflows.
- Verify customer registration, login, logout, and account management.
- Validate administrative operations where supported by the application.
- Test REST API endpoints against the official OpenAPI specification.
- Verify authentication, authorization, request validation, and response handling.
- Identify, document, and report reproducible defects with supporting evidence.
- Develop maintainable UI and API automation.
- Maintain traceability between requirements, test scenarios, test cases, automation, and defects.

## 3. Test Scope

### 3.1 In Scope: Web UI Testing

| Module | Features to Test |
|---|---|
| Home | Navigation, homepage content, category access |
| Product Catalogue | Product listing, search, filtering, sorting |
| Product Details | Product information, price, availability, quantity |
| Shopping Cart | Add, update, remove products, cart calculations |
| Guest Checkout | Guest information, billing, checkout workflow |
| Authentication | Registration, login, logout |
| Customer Account | Profile information and account operations |
| Favorites | Add and remove favorite products |
| Admin | Product, order, and user management |

### 3.2 In Scope: API Testing

The REST API testing scope includes:

- Authentication and user endpoints.
- Product endpoints.
- Category and brand endpoints.
- Cart endpoints.
- Favorites endpoints.
- Invoice endpoints.
- Payment validation endpoint.
- Message and report endpoints.

API methods, request schemas, response schemas, and documented authorization requirements will be checked against the official OpenAPI specification.

### 3.3 Out of Scope

- Production infrastructure and server administration.
- Source-code unit testing where application source code is unavailable.
- Real payment processing using actual financial information.
- Security penetration testing beyond the defined functional security checks.
- Performance benchmarking beyond the measurable project test criteria.
- Third-party services that cannot be accessed or controlled in the test environment.

## 4. User Roles and Test Coverage

| User Role | Planned Coverage |
|---|---|
| Guest | Browse products, search, sorting, cart, guest checkout |
| Customer | Login, profile, favorites, cart, checkout |
| New Customer | Registration, validation, login, account access |
| Admin | Administrative access and management functions |

Role-based access will be tested using appropriate test accounts and isolated sessions. Actual permissions will be verified against application behavior and available API documentation.

## 5. Test Approach

### 5.1 Manual Testing

Manual testing will be used for exploratory testing, initial feature verification, usability observations, and defect reproduction.

### 5.2 UI Testing

UI tests will validate visible application behavior, navigation, forms, product operations, cart workflows, and role-specific functionality.

### 5.3 API Testing

API tests will validate documented endpoints, HTTP methods, status codes, request and response structures, authentication, authorization, and data consistency.

### 5.4 Automation Testing

Playwright with JavaScript will be used for repeatable UI and API test execution. Page Object Model and reusable API utilities will be used where appropriate.

### 5.5 Integration Testing

Integration tests will verify interactions between related application components, such as product selection and cart updates, authentication and protected resources, and checkout and invoice operations.

### 5.6 Regression Testing

Regression tests will verify that previously working functionality remains stable after changes or fixes.

### 5.7 Accessibility Testing

An accessibility smoke test using axe-core will identify selected accessibility violations in important application pages.

## 6. Test Levels

| Test Level | Purpose | Planned Execution |
|---|---|---|
| Unit Testing | Validate individual source-code units | Out of scope because application source code is not available |
| Integration Testing | Verify interactions between application components and services | API and UI workflow tests |
| System Testing | Validate complete application workflows | Manual and automated UI/API tests |
| Acceptance Testing | Verify behavior against approved acceptance criteria | Requirement-based scenarios and test cases |

## 7. Test Execution Environment and Tools

| Component | Tool / Environment |
|---|---|
| Operating System | Windows |
| Browser | Chromium, Firefox, and WebKit through Playwright |
| Web Application | Toolshop |
| Buggy Application | Toolshop with Bugs |
| API | Toolshop REST API |
| API Documentation | Official OpenAPI JSON |
| UI Automation | Playwright |
| API Automation | Playwright APIRequestContext |
| Accessibility Testing | axe-core |
| Programming Language | JavaScript |
| Runtime | Node.js |
| Version Control | Git and GitHub |
| CI/CD | GitHub Actions |
| Test Documentation | Markdown, CSV/XLSX |
| AI Assistance | ChatGPT |

Actual browser availability and CI execution compatibility will be verified during implementation.

## 8. Test Data Strategy

The following data categories will be used:

- Guest sessions.
- Dedicated customer test accounts.
- Dedicated administrator test account, if available.
- Newly registered customer accounts.
- Valid and invalid login credentials.
- Existing product records.
- Valid and invalid cart quantities.
- Valid and invalid API request payloads.
- Isolated test records created through supported API operations.

Test data must be isolated where necessary to prevent one test from affecting another.

Sensitive credentials must be stored in environment variables or approved repository secrets. The `.env` file must not be committed. Real payment information and unrelated personal data must not be included in test evidence.

Test-created records should be cleaned up when safe and supported. Existing user data must not be modified or deleted without authorization.

## 9. Test Case Prioritization

| Priority | Description |
|---|---|
| P1 - High | Critical workflows such as authentication, product operations, cart, checkout, and essential administrative operations |
| P2 - Medium | Product search, sorting, favorites, profile management, and other important functionality |
| P3 - Low | Minor UI behavior and non-critical usability checks |

Priority will be assigned based on business impact, user impact, and failure risk.

## 10. Test Execution Process

1. Review the approved SRS and requirement identifiers.
2. Review application features and the official API specification.
3. Identify test scenarios for each requirement.
4. Prepare detailed test cases and isolated test data.
5. Review test cases for completeness and correctness.
6. Execute manual UI and API tests.
7. Implement and execute automated UI and API tests.
8. Record actual results and attach supporting evidence.
9. Report and classify reproducible defects.
10. Retest fixes when available.
11. Execute regression tests.
12. Review traceability and test coverage.
13. Prepare the final test execution summary.

Each test result must reflect actual execution. Tests that have not been executed must not be reported as passed.

## 11. Roles and Responsibilities

This is an individual project. The QA Engineer is responsible for:

| Responsibility | Assigned Role |
|---|---|
| Requirements analysis | Individual QA Engineer |
| Test planning and strategy | Individual QA Engineer |
| Test scenario and case preparation | Individual QA Engineer |
| Manual UI and API testing | Individual QA Engineer |
| Automation development | Individual QA Engineer |
| Test data preparation | Individual QA Engineer |
| Defect reporting and retesting | Individual QA Engineer |
| AI output review and approval | Individual QA Engineer |
| Traceability and final reporting | Individual QA Engineer |

ChatGPT is used as an AI assistant for drafting, analysis, and review. Final decisions, verification, and acceptance of project artifacts remain the responsibility of the QA Engineer.

## 12. Project Schedule

The work will be organized into the following phases:

| Phase | Activities | Expected Deliverables |
|---|---|---|
| Phase 1: Requirements and Design | Requirements analysis, architecture, data model, interfaces, compliance review, ADRs | Requirements and design documentation |
| Phase 2: Test Planning | QA strategy, test plan, acceptance scenarios, detailed test cases | Approved test planning artifacts |
| Phase 3: Framework Development | Playwright configuration, page objects, API client, authentication and test data utilities | Automation framework |
| Phase 4: Test Automation | UI tests, API tests, E2E tests, accessibility smoke test | Automated test suite |
| Phase 5: CI and Execution | GitHub Actions, repeated suite execution, failure investigation | CI workflow and execution evidence |
| Phase 6: Defect and Traceability | Defect verification, GitHub Issues, traceability matrix | Defect summary and traceability |
| Phase 7: Closure | Test result analysis, risk assessment, final reporting and demo | Final test summary and demonstration |

The phases are sequential where dependencies require it. Actual completion dates and execution results will be recorded when work is performed.

## 13. Risks and Mitigation

| Risk ID | Risk | Impact | Mitigation |
|---|---|---|---|
| RISK-01 | Application or API becomes unavailable | High | Verify availability before execution and record blocked tests |
| RISK-02 | Test accounts are unavailable or have insufficient permissions | High | Use dedicated accounts and verify access before role-based testing |
| RISK-03 | Shared test data causes interference | High | Use isolated accounts, sessions, and uniquely identifiable test records |
| RISK-04 | API documentation differs from live behavior | Medium | Compare OpenAPI contracts with actual responses and document discrepancies |
| RISK-05 | Browser-specific behavior causes inconsistent results | Medium | Run supported browser projects and investigate browser-specific failures |
| RISK-06 | Automation becomes flaky | High | Use stable locators, condition-based waits, isolated tests, and repeated execution |
| RISK-07 | Credentials or personal information are exposed | High | Use environment variables, repository secrets, and evidence review |
| RISK-08 | Limited project time prevents full execution | Medium | Prioritize P1 requirements and record remaining tests as Not Executed or Blocked |

## 14. Entry Criteria

Testing may begin when:

- The application and relevant API endpoints are accessible.
- The current SRS baseline and requirement IDs are available.
- Relevant feature and API documentation has been reviewed.
- Test scenarios and test cases are prepared.
- Required test accounts and test data are available.
- The execution environment and required tools are configured.
- Credentials are stored securely and are not committed to the repository.

## 15. Exit Criteria

The planned testing cycle may be considered complete when:

- 100% of identified P1 requirements are mapped to test cases.
- All planned P1 test cases have an actual execution status.
- All P1 test failures are investigated and documented.
- All executed test cases have recorded results and supporting evidence where applicable.
- No open Critical or Blocker defect remains without a documented disposition.
- All identified defects are recorded with severity, reproduction steps, expected and actual results, and supporting evidence.
- Automated test execution results are recorded, including failed, passed, skipped, and blocked tests.
- The traceability matrix is updated.
- Outstanding risks and limitations are documented.
- The final test summary is prepared.

A test cycle must not be declared successful solely because the exit criteria have been documented. Actual execution evidence is required.

## 16. Suspension and Resumption Criteria

### 16.1 Suspension Criteria

Testing may be suspended when:

- The application or API is unavailable and prevents meaningful execution.
- A critical environment issue prevents reliable test execution.
- Required test accounts or permissions are unavailable.
- Test execution risks modifying unrelated or protected user data.
- Credentials or sensitive information may have been exposed.
- A major application change invalidates the current test baseline.

### 16.2 Resumption Criteria

Testing may resume when:

- The application and required API services are accessible.
- Environment issues have been resolved.
- Required accounts and permissions are available.
- Test data and sessions have been restored or recreated safely.
- Security concerns have been addressed.
- Affected test cases and the test baseline have been reviewed.

Suspended tests must retain an accurate status and must not be reported as passed.

## 17. Defect Reporting and Management

Each defect report will include:

- Defect ID.
- Title and description.
- Related SRS requirement ID, where applicable.
- Module and affected user role.
- Environment and application version or URL.
- Preconditions.
- Reproduction steps.
- Expected result.
- Actual result.
- Severity and priority.
- Screenshot, trace, or supporting evidence.
- Reproduction and retest status.

Defects will be tracked through GitHub Issues. Fixes will be retested when available, and the final status will be reflected in the defect summary.

## 18. Test Deliverables

- Software Requirements Specification.
- Requirements and feature inventory.
- Architecture and data model documentation.
- API inventory and interface documentation.
- Architecture Decision Records.
- Compliance review.
- QA test strategy.
- QA test plan.
- Acceptance test scenarios.
- Detailed test cases in CSV/XLSX format.
- Playwright automation framework.
- Automated UI and API test scripts.
- CI workflow and execution reports.
- Defect reports and GitHub Issues.
- Traceability matrix.
- Final test summary.
- Demonstration video.

## 19. Assumptions and Constraints

- The application and API remain accessible during testing.
- Provided user accounts are available for their intended roles.
- Administrative functionality is tested only where authorized access is available.
- Testing is performed within the available project timeline.
- Some external integrations may not be fully testable.
- Source-code unit testing is outside the available application scope.
- Actual application behavior and the official API specification will be used as evidence.
- Unverified assumptions must be identified and resolved before being treated as confirmed requirements.

## 20. Test Plan Approval

| Review Item | Status |
|---|---|
| Test plan drafted | Completed |
| Independent AI review | Pending |
| Human review and decisions | Pending |
| Final approval | Pending |

This document is a planned testing baseline. Changes will be reviewed and recorded before the plan is treated as approved.
