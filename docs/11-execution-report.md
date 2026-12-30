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

The latest full Playwright execution was performed on 30 December 2026 using one worker across all configured projects: Chromium, Firefox, WebKit, and API.

### 3.1 Full Suite Execution

| Metric | Result |
|---|---:|
| Total Executions | 82 |
| Passed | 77 |
| Failed | 5 |
| Pass Rate | 93.90% |
| Workers | 1 |
| Overall Result | Failed |

The latest full-suite execution recorded 77 passes and five failures. All five failures were API validation issues.

### 3.2 UI Automation

| Metric | Result |
|---|---|
| Framework | Playwright |
| Browser Projects | Chromium, Firefox, WebKit |
| Unique UI Test Scenarios | 17 |
| Browser Projects | 3 |
| Total Browser Executions | 51 |
| Latest Full-Suite UI Failures | 0 |
| Latest Full-Suite UI Result | Passed |

The 17 unique UI scenarios were executed across three browser projects, producing 51 browser-specific executions.

The homepage Firefox price-sorting test initially failed because the test read product prices before the sorting operation had completed. The test was updated to wait for the sorted state using Playwright's polling assertion. A standalone Firefox homepage run subsequently passed all five homepage tests.

The latest full-suite execution also completed without UI failures.

### 3.3 API Automation

| Metric | Result |
|---|---:|
| Total API Tests | 31 |
| Passed | 26 |
| Failed | 5 |
| Result | Failed |

The five failing tests are:

| Test ID | Description | Expected | Actual |
|---|---|---:|---:|
| TC-027 | Reject registration with malformed email | 422 | 201 |
| TC-140 | Reject postcode lookup when country is missing | 422 | 404 |
| TC-141 | Reject postcode lookup when postcode is missing | 422 | 404 |
| TC-142 | Reject country exceeding maximum length | 422 | 404 |
| TC-143 | Reject postcode exceeding maximum length | 422 | 404 |

TC-027 is tracked as BUG-011 in GitHub Issue #1.

TC-140 through TC-143 represent a postcode lookup validation contract discrepancy and are tracked as BUG-012. The endpoint returns HTTP 404 instead of the documented HTTP 422 for these invalid inputs.

The expected status-code assertions have not been weakened to make the tests pass.

### 3.4 Full-Suite Execution History

| Run | Total | Passed | Failed | Observation |
|---|---:|---:|---:|---|
| Current Run 1 | 82 | 76 | 6 | Firefox price sorting and five API failures |
| Current Run 2 | 82 | 77 | 5 | Firefox issue resolved; five API failures remain |

The Firefox sorting issue was addressed between these two executions.

The earlier three historical executions in Section 2 were performed against a different, smaller test inventory. They are retained as historical results and are not counted as three executions of the current 82-test suite.

The current suite has two recorded full executions. The three-run execution requirement is therefore not yet established for the current test inventory.

### 3.5 GitHub Actions CI Execution

The previously recorded GitHub Actions execution ran 50 tests and recorded 32 passes and 18 failures. Seventeen UI failures occurred alongside an HTTP 403 response from the external Toolshop website in the GitHub Actions environment. One API failure was TC-027.

These results belong to an earlier execution stage and are retained as historical CI evidence. A new successful CI execution with an uploaded HTML report artifact has not yet been established by the latest local test results.

## 4. Known Execution Issues

### BUG-011 â€” Malformed Email Registration

- Test ID: TC-027
- Endpoint: `POST /users/register`
- Expected: HTTP 422
- Actual: HTTP 201

The API accepts a malformed email address during registration instead of rejecting it with the expected validation response.

### BUG-012 â€” Postcode Lookup Validation

- Test IDs: TC-140, TC-141, TC-142, TC-143
- GitHub Issue: https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/2
- Endpoint: `GET /postcode-lookup`
- Expected: HTTP 422
- Actual: HTTP 404

The endpoint returns HTTP 404 for missing and oversized country or postcode parameters instead of the documented HTTP 422 validation response.

### Firefox Homepage Price Sorting

The Firefox homepage price-sorting test initially failed because the UI had not completed sorting when the assertion read the product prices.

The synchronization logic was updated to wait for the sorted state. A standalone Firefox homepage run passed all five tests, and the subsequent full-suite run passed the Firefox test.

This issue is treated as an automation synchronization problem rather than a confirmed application defect.

## 5. Known Test Execution Limitations

The latest test inventory contains:

- 17 unique UI scenarios, executed across Chromium, Firefox, and WebKit.
- 31 API tests.
- 82 total browser-specific and API test executions in the full suite.

The Module 18 B6 requirement calls for:

- 40 unique UI tests.
- 30 API tests.
- At least one full end-to-end journey.
- At least one data-isolation test.
- At least one accessibility smoke test using axe.
- P1 UI tests passing on Chromium, Firefox, and WebKit.

The API test-count requirement is met with 31 tests. The 40 unique UI test requirement is not yet met with 17 unique scenarios.

Completion of the E2E, data-isolation, and axe accessibility requirements must be verified separately before B6 can be reported as complete.

The 51 browser-specific UI executions must not be counted as 51 unique UI tests.

## 6. Follow-up Actions

| ID | Action | Priority | Status |
|---|---|---|---|
| EA-01 | Investigate BUG-011 and TC-027 | High | Open |
| EA-02 | Investigate BUG-012 and postcode lookup validation | High | Open |
| EA-03 | Increase unique UI test coverage to 40 | High | Pending |
| EA-04 | Verify full E2E journey coverage | High | Pending verification |
| EA-05 | Verify data-isolation test coverage | High | Pending verification |
| EA-06 | Verify axe accessibility smoke coverage | High | Pending verification |
| EA-07 | Complete the third full-suite execution | High | Pending |
| EA-08 | Verify GitHub Actions execution and HTML report artifact | High | Pending |
| EA-09 | Update traceability and final test summary | High | Pending |

## 7. Conclusion

The latest full Playwright execution recorded 77 passes and five failures out of 82 tests, achieving a 93.90% pass rate.

The UI suite completed without failures across Chromium, Firefox, and WebKit. It contains 17 unique scenarios and 51 browser-specific executions.

The API suite contains 31 tests, of which 26 passed and five failed. The failures represent two validation defects: BUG-011 for malformed email registration and BUG-012 for postcode lookup validation.

The Firefox price-sorting synchronization issue was resolved and passed in the subsequent full-suite execution.

The project still requires additional unique UI test coverage, verification of E2E, data-isolation and accessibility smoke tests, a third full-suite execution, and final CI verification.

**Execution status: Partially passing. B6 completion is not yet established.**
