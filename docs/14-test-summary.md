# Test Summary and AI-Assisted QA Review

## 1. Project Overview

| Field | Details |
|---|---|
| Project | Toolshop |
| Project Type | Module 18 - Full AI-Driven QA Project |
| Option | A |
| Automation Framework | Playwright |
| Language | JavaScript |

The project applies AI-assisted techniques to requirements analysis, test design, exploratory testing, automation, and defect documentation.

## 2. Latest Execution Summary

### 2.1 UI Automation

| Metric | Result |
|---|---|
| Browser Projects | Chromium, Firefox, WebKit |
| Test Scenarios | 22 |
| Total Executions | 66 |
| Passed | 64 |
| Failed | 2 |
| Result | Two accessibility failures |

The latest full execution completed 66 UI test executions across three browser projects.

The A11Y-001 accessibility smoke test passed in Chromium but failed in Firefox and WebKit. Both failures identified the same serious axe-core `list` violation: three `<ul>` elements directly contain `<fieldset>` elements instead of valid list items.

The accessibility assertion remains strict. The issue is tracked as BUG-013.

All homepage sorting tests passed across Chromium, Firefox, and WebKit.

### 2.2 API Automation

| Metric | Result |
|---|---|
| Total Tests | 32 |
| Passed | 27 |
| Failed | 5 |
| Result | Five API failures |

**Failed tests:**

| Test Case | Observed Response | Expected Response | Defect |
|---|---:|---:|---|
| TC-027 | HTTP 201 | HTTP 422 | BUG-011 |
| TC-140 | HTTP 404 | HTTP 422 | BUG-012 |
| TC-141 | HTTP 404 | HTTP 422 | BUG-012 |
| TC-142 | HTTP 404 | HTTP 422 | BUG-012 |
| TC-143 | HTTP 404 | HTTP 422 | BUG-012 |

TC-027 demonstrates that the registration API accepts a malformed email address.

TC-140 through TC-143 demonstrate that the postcode lookup endpoint returns HTTP 404 instead of the documented HTTP 422 validation response for invalid requests.

### 2.3 Historical Execution Results

Three earlier local executions were recorded before the additional UI test coverage:

| Run | Passed | Failed | Total | Duration |
|---|---:|---:|---:|---|
| 1 | 25 | 1 | 26 | 39.3 seconds |
| 2 | 21 | 5 | 26 | 1.5 minutes |
| 3 | 24 | 2 | 26 | 57.1 seconds |

TC-027 failed in all three historical runs. Other failures included intermittent request-context and homepage product-list visibility issues.

These results are historical and are not the latest execution results.

## 3. Defect Summary

The defect inventory contains 13 recorded observations: 11 UI/accessibility findings and 2 API findings.

| Defect ID | Area | Summary |
|---|---|---|
| BUG-001 | Header | Misspelled Contact label |
| BUG-002 | Header | Broken logo image |
| BUG-003 | Catalogue | Reversed sorting behavior |
| BUG-004 | Catalogue | Price range filter failure |
| BUG-005 | Product details | Overlapping actions and missing Compare control |
| BUG-006 | Product details | Quantity controls failure |
| BUG-007 | Home route | Incorrect page content |
| BUG-008 | Favourites | Inconsistent favourite creation |
| BUG-009 | Registration | Valid first name rejected |
| BUG-010 | Customer account | User dropdown displays data error |
| BUG-011 | Registration API | Malformed email accepted with HTTP 201 |
| BUG-012 | Postcode lookup API | Invalid requests return HTTP 404 instead of HTTP 422 |
| BUG-013 | Accessibility | Invalid list structure containing direct fieldset children |

Detailed observations, reproduction steps, evidence, severity, and GitHub issue links are maintained in `docs/12-defect-summary.md`.

## 4. AI-Assisted QA Reflections

### 4.1 API Validation and Negative Testing

TC-027 demonstrates the importance of negative API testing. AI can help generate invalid input classes and review response expectations, but actual application behavior must be established through execution.

### 4.2 Boundary and Input Validation

BUG-009 highlights the need to test realistic input variations, including valid names containing spaces. Validation expectations should come from approved requirements.

### 4.3 State Transition Testing

BUG-008 demonstrates why stateful interactions should be tested through initial state, attempted transition, response, and resulting state.

### 4.4 UI Behavior and Visual Testing

The exploratory findings demonstrate that functional assertions alone may not detect all navigation, layout, and visual issues. Browser execution and human inspection remain necessary.

### 4.5 Automation Reliability

The earlier intermittent failures show that an automation failure is not automatically an application defect. Fixture lifecycle, synchronization, and test isolation should be investigated without weakening assertions merely to obtain passing results.

## 5. Traceability and Outstanding Work

| Item | Current Status |
|---|---|
| SRS P1 inventory | 47 identified requirements |
| Feature inventory | 47 of 47 P1 requirement tags matched |
| Test case inventory | 144 cases |
| P1 test cases | 86 |
| P1 requirement test coverage | Four P1 requirements lack corresponding P1-priority test cases |
| UI automation | 64 passed, 2 failed out of 66 executions |
| API automation | 27 passed, 5 failed out of 32 tests |
| Full test suite | 91 passed, 7 failed out of 98 tests |
| Defect inventory | 13 recorded observations |
| RTM | Documented in `docs/13-traceability.md` |
| Demo video | Not yet recorded |
| AI usage and review logs | Require final completion verification |

The RTM documents the remaining requirement-to-test and automation mapping gaps. These gaps are not treated as completed coverage.

## 6. Overall Assessment

The latest full Playwright execution completed 98 tests across Chromium, Firefox, WebKit, and API projects.

A total of 91 tests passed and 7 failed.

The two UI failures were accessibility violations detected in Firefox and WebKit. The five API failures exposed registration email validation and postcode lookup validation issues. These findings are documented as BUG-011, BUG-012, and BUG-013.

The homepage sorting tests passed across all three browser projects. No assertions were weakened to obtain passing results.

The project includes exploratory defect findings, automated test execution evidence, requirement traceability, GitHub issue tracking, and AI-assisted QA reflections.

**Overall status: In progress - outstanding defects and final documentation/demo deliverables remain.**