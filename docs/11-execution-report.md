# Test Execution Report

## 1. Project Information

| Field | Details |
|---|---|
| Project | Toolshop |
| Project Type | Module 18 - Full AI-Driven QA Project |
| Project Option | Option A |
| Automation Framework | Playwright |
| Test Language | JavaScript |
| Historical Browser | Chromium (Runs 1-3) |
| Latest UI Browser Projects | Chromium, Firefox, WebKit (Section 3) |
| Repository | `toolshop-ai-driven-qa` |
| Historical Execution Branch | `module18-completion` |
| Current Repository Branch | `main` |
| Historical Execution Commit (Runs 1-3) | `295b712a348293693b706e889f20c793909b2a39` |
| Report Date | 29 December 2026 |

The historical execution results refer to the `module18-completion` branch and the commit listed above. The current repository documentation and subsequent project updates are maintained on the `main` branch. These branch references represent different stages of the project and should not be interpreted as the same execution state.

## 2. Execution Overview

Three historical local Playwright executions were performed against the test suite containing 26 tests at the time of those executions.

### 2.1 Local Execution Results

| Run | Passed | Failed | Duration | Observations |
|---|---:|---:|---|---|
| Run 1 | 25 | 1 | 39.3 seconds | TC-027 failed |
| Run 2 | 21 | 5 | 1.5 minutes | TC-027 and transient fixture/request-context failures on TC-104-TC-107 |
| Run 3 | 24 | 2 | 57.1 seconds | TC-027 and intermittent Chromium homepage product-list visibility timeout |

### 2.2 Execution Interpretation

The three runs demonstrate that the historical test suite was not consistently green.

TC-027 failed in all three executions. The other observed failures were intermittent and included request-context disposal and homepage product-list visibility timeout behavior.

These results must not be interpreted as proof that the application is stable or that all test cases pass. The transient failures require investigation, and the persistent TC-027 failure requires defect tracking.

No assertions were weakened to obtain a passing result.

## 3. Latest Automation Execution Results

The following results represent the latest recorded UI and API automation executions after the additional UI test coverage was committed.

These results are reported separately from the three historical executions in Section 2.

### 3.1 UI Automation

| Metric | Result |
|---|---|
| Framework | Playwright |
| Browser Projects | Chromium, Firefox, WebKit |
| Unique UI Test Scenarios | 11 |
| Browser Projects | 3 |
| Total Executions | 33 |
| Passed | 33 |
| Failed | 0 |
| Result | Passed |

The UI suite contains 11 unique test scenarios. Each scenario was executed across three browser projects, resulting in 33 successful browser-specific executions.

### 3.2 API Automation

| Metric | Result |
|---|---|
| Framework | Playwright |
| Total Tests | 17 |
| Passed | 16 |
| Failed | 1 |
| Result | One failure |

**Failed test:** TC-027 - Reject registration with malformed email.

**Endpoint:** `POST /users/register`

**Observed:** HTTP 201
**Expected:** HTTP 422

The API accepts a malformed email during registration. This finding is documented as BUG-011 and tracked in GitHub Issue #1.

### 3.3 Overall Interpretation

The latest UI automation execution passed across all three configured browser projects. API automation recorded one persistent validation failure.

The UI and API results are reported separately because they represent different test suites and execution structures.

The 33 UI executions represent 11 unique scenarios executed across three browser projects. They do not represent 33 unique UI test scenarios. The 17 API tests are a separate test suite.

The historical 26-test inventory and the latest UI/API execution counts represent different execution stages and must not be added together or interpreted as one consolidated test inventory.

The earlier three local executions in Section 2 are retained as historical results. They are not the latest execution results.

### 3.3 GitHub Actions CI Execution

A subsequent GitHub Actions execution ran 50 tests and recorded 32 passes and 18 failures.

| Metric | Result |
|---|---:|
| Total Executions | 50 |
| Passed | 32 |
| Failed | 18 |
| UI Failures | 17 |
| API Failures | 1 |
| Overall Result | Failed |

The 17 UI failures occurred alongside an HTTP 403 response from the external Toolshop website in the GitHub Actions environment. A local availability check returned HTTP 200. The CI-specific access issue is under investigation; therefore, these UI failures are not classified as confirmed application defects.

The API failure was TC-027, which received HTTP 201 instead of the expected HTTP 422 for malformed email registration. This is the previously documented BUG-011, tracked in GitHub Issue #1.

A separate diagnostic step has been added to the workflow to check the HTTP availability of the configured UI and API targets. Its results are pending.

## 4. Known Execution Issues

### TC-027 - Malformed Email Registration

The API test identified that a registration request containing a malformed email address returned HTTP 201 instead of the expected HTTP 422 response.

This behavior is tracked as BUG-011.

### TC-104-TC-107 - Fixture and Request Context Instability

During Run 2, transient failures included:

- 30-second timeouts.
- Request context disposed errors.
- Failures associated with the TC-104-TC-107 fixture.

Further investigation is required to determine whether these failures originate from fixture lifecycle management, request-context cleanup, or environment instability.

### Homepage Product Listing Visibility

Run 3 included an intermittent Chromium visibility timeout involving homepage product listings.

The issue requires investigation before classifying it as an application defect or an automation synchronization problem.

## 5. Known Test Execution Limitations

The historical execution inventory referenced in Section 2 contained 26 Playwright tests.

The latest recorded execution results in Section 3 represent additional and separately reported automation coverage:

- UI: 11 unique scenarios executed across three browser projects, producing 33 successful executions.
- API: 17 tests, with 16 passing and one failing.

The Module 18 B6 requirement calls for 40 UI tests and 30 API tests, in addition to E2E, data-isolation, and axe smoke coverage.

Completion of these requirements has not been established by the available handoff. The actual unique test inventory, requirement mapping, and execution evidence must be inspected before reporting B6 as complete.

The 33 UI browser executions must not be counted as 33 unique UI tests when evaluating the 40-UI-test requirement.

## 6. Follow-up Actions

| ID | Action | Priority | Status |
|---|---|---|---|
| EA-01 | Investigate BUG-011 and TC-027 | High | Open |
| EA-02 | Investigate TC-104-TC-107 fixture lifecycle failures | High | Open |
| EA-03 | Investigate homepage product-list visibility timeout | Medium | Open |
| EA-04 | Verify required unique UI and API test inventory for B6 | High | Pending verification |
| EA-05 | Verify E2E, data-isolation, and axe smoke coverage | High | Pending verification |
| EA-06 | Execute the complete suite after investigation | High | Pending |
| EA-07 | Verify GitHub Actions execution and artifacts | High | Pending |

## 7. Conclusion

Three historical local executions were recorded against the 26-test suite. TC-027 was a persistent failure across all three runs, while additional intermittent automation failures occurred in the second and third runs.

The latest recorded UI execution passed all 33 browser-specific executions, representing 11 unique scenarios across Chromium, Firefox, and WebKit. The latest API execution recorded 16 passes and one failure.

The historical execution results and latest UI/API results represent separate execution stages and have therefore been reported independently.

The project requires further stabilization, test inventory verification, and evidence verification before a fully passing execution status or complete B6 compliance can be reported.

**Execution status: Not consistently passing.**