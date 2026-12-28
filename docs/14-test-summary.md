# Test Summary and AI-Assisted QA Review

## 1. Project Overview

The Toolshop project applies AI-assisted techniques throughout the software testing lifecycle, including requirements analysis, acceptance scenario preparation, test design, exploratory testing support, automation, and defect documentation.

**Project:** Toolshop
**Project Type:** Module 18 - Full AI-Driven QA Project
**Option:** A
**Automation Framework:** Playwright
**Language:** JavaScript

## 2. Execution Summary

Three local Playwright executions were recorded.

| Run | Passed | Failed | Total | Duration |
|---|---:|---:|---:|---|
| 1 | 25 | 1 | 26 | 39.3 seconds |
| 2 | 21 | 5 | 26 | 1.5 minutes |
| 3 | 24 | 2 | 26 | 57.1 seconds |

The suite did not achieve consistent passing results.

TC-027 failed in all three runs. Other failures included transient fixture/request-context problems and a homepage product-list visibility timeout.

## 3. Defect Summary

The handoff records 11 observed defects:

- Navbar Contact label spelling.
- Broken header logo.
- Reversed catalogue sorting.
- Non-functional price range filter.
- Overlapping product actions and missing Compare control.
- Product quantity controls failing.
- Incorrect content loaded by the home route.
- Inconsistent favourite creation behavior.
- Valid first name rejected during registration.
- Customer dropdown displays "User Data not found".
- Malformed registration email returns HTTP 201 instead of HTTP 422.

The detailed observations are maintained in `docs/12-defect-summary.md`.

## 4. AI-Assisted QA Reflections

### Reflection 1 - API Validation and Negative Testing

The TC-027 finding demonstrates why negative API tests are necessary. A registration endpoint returning HTTP 201 for malformed email input can indicate an input-validation or response-contract problem.

AI can assist in generating negative input classes and reviewing expected API behavior. The actual response must still be verified through execution.

### Reflection 2 - Boundary and Input Validation

The first-name validation observation highlights the importance of testing realistic input variations, including names containing spaces.

AI-generated test data should include realistic valid and invalid classes. Validation rules must come from approved requirements rather than assumptions.

### Reflection 3 - State Transition Testing

The inconsistent favourite behavior illustrates why testing only a button click is insufficient.

The test should consider the initial favourite state, the attempted transition, the response, and the resulting state. Repeated operations should be examined without assuming undocumented behavior.

### Reflection 4 - UI Behavior and Visual Testing

The catalogue sorting, price filter, broken logo, overlapping controls, and incorrect home route show that functional assertions alone may not cover all user-visible issues.

AI can help identify additional visual and navigation test scenarios. Human review and browser execution are still necessary to establish the actual defect.

### Reflection 5 - Automation Reliability

The intermittent request-context and visibility failures demonstrate that an automation failure is not automatically an application defect.

AI-assisted analysis can help investigate fixture lifecycle, synchronization, and test isolation. However, assertions must not be weakened merely to obtain a green run.

## 5. Outstanding Verification

The following items must be checked before final completion claims:

| Item | Required Verification |
|---|---|
| A1â€“A10 | Compare each deliverable against the assignment rubric |
| B1â€“B11 | Verify all required deliverables |
| B6 | Verify 40 UI tests, 30 API tests, E2E, data isolation, and axe smoke |
| AI review log | Verify at least 40 decided findings and at least 8 rejected findings |
| RTM | Verify all 46 P1 requirement IDs |
| GitHub | Verify merge, push, CI status, and artifacts |

## 6. Overall Assessment

The project has recorded meaningful exploratory and automated testing evidence, including one persistent API validation failure and multiple UI observations.

However, the three local executions were not consistently passing. Several assignment-completion metrics remain unverified.

**Overall status: In progress - evidence and execution stabilization required.**
