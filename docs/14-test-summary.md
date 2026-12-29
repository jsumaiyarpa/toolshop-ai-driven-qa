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
| Test Scenarios | 11 |
| Total Executions | 33 |
| Passed | 33 |
| Failed | 0 |
| Result | Passed |

All 11 UI test scenarios passed across the three configured browser projects.

### 2.2 API Automation

| Metric | Result |
|---|---|
| Total Tests | 17 |
| Passed | 16 |
| Failed | 1 |
| Result | One failure |

**Failed test:** TC-027 - Reject registration with malformed email.

- Endpoint: `POST /users/register`
- Observed response: HTTP 201
- Expected response: HTTP 422
- Defect: BUG-011
- Tracking: GitHub Issue #1

The API currently accepts a malformed email during registration.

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

The defect inventory contains 11 recorded observations:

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
| BUG-009 | Registration | Valid first name containing a space rejected |
| BUG-010 | Customer account | User dropdown displays data error |
| BUG-011 | Registration API | Malformed email accepted with HTTP 201 |

Detailed observations are maintained in `docs/12-defect-summary.md`.

The defects are recorded as open or not verified as fixed unless retest evidence establishes otherwise. Severity assessments remain provisional.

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
| Test case inventory | 130 cases |
| P1 test cases | 82 |
| P1 requirement test coverage | Four P1 requirements lack corresponding P1-priority test cases |
| UI automation | 33 of 33 executions passed |
| API automation | 16 passed, 1 failed |
| Defect inventory | 11 recorded observations |
| RTM | Documented in `docs/13-traceability.md` |
| Demo video | Not yet recorded |
| AI usage and review logs | Require final completion verification |

The RTM documents the remaining requirement-to-test and automation mapping gaps. These gaps are not treated as completed coverage.

## 6. Overall Assessment

The latest UI automation execution passed across Chromium, Firefox, and WebKit. API automation identified one outstanding registration validation failure, tracked as BUG-011.

The project has documented exploratory findings, automated execution evidence, requirement traceability, and AI-assisted QA reflections.

**Overall status: In progress - final documentation and demo deliverables remain.**
