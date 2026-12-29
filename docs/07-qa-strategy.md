# QA Strategy v2 - Toolshop

## Document Information

| Item | Value |
|---|---|
| Version | 2.0 |
| Project | Toolshop |
| Strategy Type | Risk-based UI, API and exploratory testing |
| Automation | Playwright with JavaScript |
| Review Round | STRATEGY-R1 |

## 1. Risk Assessment Method

Risks are scored using Impact x Likelihood.

| Score | Impact / Likelihood |
|---|---|
| 1 | Low |
| 2 | Medium |
| 3 | High |


Both dimensions use the same independent scale:
- Impact: Low = 1, Medium = 2, High = 3.
- Likelihood: Low = 1, Medium = 2, High = 3.

The risk score is calculated as Impact × Likelihood. The resulting score determines the priority using the mapping above.
Priority mapping:
- P1: Score 6-9. Critical risk requiring release-gating controls.
- P2: Score 3-4. Important risk requiring planned testing and mitigation.
- P3: Score 1-2. Lower risk requiring proportionate monitoring.

Risk priority is determined by the calculated score, not assigned independently.

## 2. Risk Matrix

| Risk ID | Risk Area | Impact | Likelihood | Score | Priority | Mitigation / Test Approach | SRS References |
|---|---|---|---|---:|---|---|---|
| R-01 | Authentication and authorization failures | High | Medium | 6 | P1 | Test valid and invalid login, unauthenticated access, role restrictions, token handling and secret redaction. | FR-20, FR-34, NFR-05, NFR-06, API-02, API-03 |
| R-02 | Checkout, payment and invoice inconsistencies | High | Medium | 6 | P1 | Compare cart totals and checkout information with documented API invoice responses; test invalid and incomplete payment data. | FR-28, FR-29, FR-31, FR-32, API-09, API-10, NFR-12 |
| R-03 | Product catalogue search, filtering and sorting errors | Medium | High | 6 | P1 | Use positive, negative and boundary datasets; compare UI results with documented API responses. | FR-04, FR-05, FR-06, FR-07, API-04, API-05, API-06 |
| R-04 | Registration and input validation failures | High | High | 9 | P1 | Test malformed, missing, duplicate and boundary inputs at UI and API levels. Preserve failing assertions and report reproducible defects. | FR-17, FR-18, API-01, NFR-07 |
| R-05 | Favourite creation, removal and duplicate-state inconsistencies | Medium | Medium | 4 | P2 | Test add, retrieve and remove operations; isolate test data and verify cleanup. | FR-09, FR-26, FR-27, API-08 |
| R-06 | Cross-browser and responsive UI inconsistencies | Medium | Medium | 4 | P2 | Execute release-critical UI journeys on Chromium, Firefox and WebKit; inspect responsive layouts. | NFR-10, NFR-11 |
| R-07 | Accessibility regressions | Medium | Low | 2 | P3 | Run axe-core accessibility smoke checks and investigate reported violations. | NFR-09 |
| R-08 | Shared or contaminated test data affecting test isolation | High | Medium | 6 | P1 | Use dedicated test accounts, unique test data, API-based setup and cleanup, and checks that one test does not modify another user's data. | FR-42, NFR-05, NFR-12 |


## 2.1 Risk Reassessment

Risk ratings must be reviewed and updated when:
- A new P1 defect is discovered.
- Repeated CI failures reveal a previously unidentified risk.
- A significant application, API, infrastructure or test-environment change occurs.
- A mitigation fails or new evidence changes the estimated impact or likelihood.

Updated ratings, reasons and resulting test-priority changes must be recorded in the QA review or execution documentation.
## 3. Test Mix and Scope

### 3.1 API Testing

Target: At least 30 unique API test cases.

Coverage:
- API contract and response validation.
- Authentication and authorization.
- Product retrieval, search, filtering and pagination.
- Cart and favourite operations.
- Invoice and payment validation.
- Negative, boundary and unauthorized requests.
- Test data setup and cleanup.

### 3.2 UI Testing

Target: At least 40 unique UI test cases.

Coverage:
- Guest browsing and navigation.
- Registration and login.
- Product search, filtering and sorting.
- Product details and favourites.
- Cart operations and checkout.
- Customer and administrator workflows where supported by verified requirements.
- Data isolation.
- Accessibility smoke testing with axe-core.

P1 UI journeys must pass on Chromium, Firefox and WebKit.

### 3.3 Exploratory Testing

The normal Toolshop application is the target for automation. The deliberately buggy application at `https://bugs.practicesoftwaretesting.com/` is used separately for defect hunting.

Exploratory findings must include reproducible steps, expected and actual results, severity, SRS reference and screenshot or trace evidence.

### 3.4 Current Automation Baseline

The following figures describe the recorded project state, not completed targets:

| Measure | Current Recorded State | Required Target |
|---|---:|---:|
| Unique UI scenarios | 11 | 40+ |
| Unique API tests | 17 | 30+ |
| Discovered test executions | 50 | Not a unique-test target |
| Local full-suite result | 49 passed, 1 failed | All required tests passing |
| Latest recorded CI result | 32 passed, 18 failed | Green pipeline |

The latest recorded CI failures include UI requests blocked with HTTP 403 in the GitHub runner and an API registration validation failure. The local malformed-email test also returned HTTP 201 instead of the expected HTTP 422. These failures must be investigated and must not be hidden by weakening assertions.

## 4. Entry Criteria

Testing may start when all applicable conditions are satisfied:

1. The normal UI base URL is reachable and returns an expected successful HTTP response.
2. At least one documented API endpoint is reachable and returns its expected response.
3. Required environment variables are present; credentials are stored only in `.env` or GitHub Secrets.
4. The test account can authenticate successfully.
5. Test-data creation and cleanup have been verified before tests that modify data.
6. Required Playwright browsers and project dependencies are installed.
7. Test reports and evidence directories are writable.

If a condition is not met, record the blocked test scope and reason instead of reporting a successful test run.

## 5. Exit Criteria

The project test cycle is considered complete only when:

1. At least 40 unique UI tests and 30 unique API tests are implemented.
2. Every P1 requirement has 100% traceability to acceptance scenarios, test cases and automated tests.
3. All P1 automated tests pass on the required browser projects.
4. The full suite has been executed three times, with every failure and flaky test explained and fixed or explicitly quarantined.
5. No unresolved P1 defect remains without an explicit release decision.
6. The final GitHub Actions workflow is green and uploads the HTML report artifact.
7. Defect reports contain reproducible steps, severity, expected versus actual results, SRS references and evidence.
8. Execution results and the final go/no-go recommendation are documented.

A test target is not considered achieved merely because it is listed in this strategy.

## 6. Suspension Criteria

Suspend the affected test scope when:

- The application or required API remains unavailable during three consecutive health checks.
- Valid test credentials repeatedly fail because of an authentication service problem.
- Test-data cleanup fails and creates a risk of modifying shared or unrelated data.
- A credential or token is exposed in source control or test output.
- The CI environment blocks the application, for example through persistent HTTP 403 responses.

Record the affected tests, observed error, timestamp and recovery condition. Resume only after the blocker is resolved and the relevant health or isolation check succeeds.

## 7. Review Decisions (STRATEGY-R1)

The review decisions and their rationale are recorded in `docs/00-ai-review-log.md` under STRATEGY-R1.

## 8. Strategy Limitations

- Risk ratings are qualitative estimates and should be revised when new evidence becomes available.
- Proposed test targets are project requirements, not claims of current completion.
- Performance and load testing with k6 is outside the required baseline unless separately approved.
- Unverified application behaviour must remain marked for verification and must not be treated as an established requirement.

