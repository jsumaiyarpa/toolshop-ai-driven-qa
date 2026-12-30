# Requirements Traceability Matrix (RTM)

## 1. Purpose

This document defines the traceability between the Software Requirements Specification (SRS), feature inventory, test cases, automated tests, execution results, and reported defects for the Toolshop QA project.

The traceability chain is:

SRS Requirement → Feature → Test Case → Automated Test → Execution Evidence → Defect

The purpose of this matrix is to identify which requirements have corresponding tests, which tests are automated, and where traceability gaps or inconsistencies remain.

## 2. Sources and Scope

The following project artifacts were used to prepare this matrix:

| Artifact | Source | Purpose |
|---|---|---|
| Software Requirements Specification | `docs/01-srs.md` | Requirement IDs and priorities |
| Feature Inventory | `docs/evidence/feature-inventory.md` | Requirement-to-feature traceability |
| Test Case Inventory | `docs/10-test-cases.csv` | Test case IDs, priorities, and SRS references |
| API Automation | `tests/api/` | Automated API test references |
| UI Automation | `tests/ui/` | Automated UI scenarios |
| Defect Summary | `docs/12-defect-summary.md` | Recorded defects |
| GitHub Issues | GitHub Issues #1–#13 | Defect tracking for BUG-001 through BUG-013 |

### 2.1 Verified Inventory Counts

| Metric | Verified Count |
|---|---:|
| Total test cases in CSV | 144 |
| P1 test cases in CSV | 86 |
| P1 requirements in SRS | 47 |
| Unique SRS IDs referenced by P1 test cases | 46 |
| P1 feature tags | 47 |
| Documented defects | 13 |
| Unique UI scenarios in latest local test inventory | 22 |
| UI test executions across three browsers | 66 |
| API test cases in latest local test inventory | 32 |
| Total discovered automated test executions | 98 |

**Execution clarification:** The 98 figure represents discovered test executions, not 98 passing tests. Actual execution outcomes must be reported separately using the relevant Playwright run results.

## 3. SRS P1 Requirement Inventory

The following 47 requirements are marked P1 in the SRS:

| Category | P1 Requirement IDs |
|---|---|
| Functional Requirements | FR-01, FR-02, FR-03, FR-04, FR-05, FR-08, FR-10, FR-11, FR-12, FR-13, FR-15, FR-16, FR-17, FR-18, FR-19, FR-20, FR-21, FR-23, FR-28, FR-29, FR-30, FR-31, FR-32, FR-33, FR-34, FR-35, FR-36, FR-37, FR-38, FR-42 |
| API Requirements | API-01, API-02, API-03, API-04, API-05, API-06, API-07, API-09, API-10, API-11 |
| Non-Functional Requirements | NFR-03, NFR-04, NFR-05, NFR-06, NFR-07, NFR-10, NFR-12 |

## 4. Requirement-to-Feature Traceability

The P1 requirement IDs extracted from the SRS were compared with the P1 requirement tags in the feature inventory.

| Traceability Check | Result |
|---|---:|
| P1 requirements in SRS | 47 |
| P1 requirement tags in feature inventory | 47 |
| Matching requirement IDs | 47 |
| Unmatched IDs | 0 |

**Result:** All 47 identified P1 requirement IDs have corresponding P1 feature tags in the feature inventory.

This confirms ID-level requirement-to-feature traceability. It does not independently establish that every feature has passed functional testing.

## 5. Requirement-to-Test Case Traceability

The test case inventory contains 144 test cases, including 86 P1 test cases.

The P1 test case records reference 46 unique SRS IDs. Comparing these IDs against the 47 P1 SRS requirements identifies four requirements without a corresponding P1 test case in the CSV:

| SRS Requirement | SRS Priority | Existing Test Case | CSV Test Priority | Traceability Status |
|---|---|---|---|---|
| FR-37 | P1 | TC-096 | P2 | P1 test coverage gap |
| FR-38 | P1 | TC-097 | P2 | P1 test coverage gap |
| API-05 | P1 | TC-101, TC-102 | P2 | Priority inconsistency; see Section 8 |
| NFR-10 | P1 | TC-118 | P2 | P1 test coverage gap |

These requirements have test case references, but their current CSV priority assignments do not provide P1 test coverage.

### 5.1 P1 Test Cases Referencing P2 Requirements

The comparison also identifies P1 test cases associated with the following P2 SRS requirements:

| SRS Requirement | SRS Priority | Test Case | Test Priority | Note |
|---|---|---|---|---|
| API-08 | P2 | TC-065 | P1 | Risk-based negative authentication test |
| API-12 | P2 | TC-107, TC-108 | P1 | Risk-based product update and authorization tests |
| FR-39 | P2 | TC-098 | P1 | Risk-based unauthorized admin activity test |

A P1 test case for a P2 requirement is not automatically an error. Test priority may be higher than requirement priority when the test addresses a significant risk.

## 6. API Automated Test Traceability

The following mappings are explicitly present in the API automation source files.

### 6.1 Authentication and Registration

| Test Case / Requirement | Automated Test Description | Source |
|---|---|---|
| API-02 | Customer login returns a valid token response | `tests/api/auth.spec.js` |
| API-02 | Invalid customer credentials are rejected | `tests/api/auth.spec.js` |
| API-03 | Authenticated customer can retrieve their profile | `tests/api/auth.spec.js` |
| API-03 | Unauthenticated customer cannot retrieve their profile | `tests/api/auth.spec.js` |
| TC-025 / API-01 | Register a new customer through the API | `tests/api/auth.spec.js` |
| TC-026 / API-01 | Reject registration with a missing first_name | `tests/api/auth.spec.js` |
| TC-027 / API-01 | Reject registration with malformed email | `tests/api/auth.spec.js` |

API-02 and API-03 are explicitly referenced in automated test names, but their corresponding CSV test case IDs are not identified in the automation source comments.

### 6.2 Product API

| Test Case | SRS ID | Automated Test Description | Source |
|---|---|---|---|
| TC-099 | API-04 | Retrieve the product list | `tests/api/products.spec.js` |
| TC-100 | API-04 | Retrieve products using a page parameter | `tests/api/products.spec.js` |
| TC-101 | API-05 | Filter products by brand | `tests/api/products.spec.js` |
| TC-102 | API-05 | Filter products by category | `tests/api/products.spec.js` |
| TC-103 | API-06 | Search products using a matching term | `tests/api/products.spec.js` |
| TC-104 | API-06 | Search products using an empty query | `tests/api/products.spec.js` |
| TC-105 | API-11 | Retrieve a product using a valid ID | `tests/api/products.spec.js` |
| TC-106 | API-11 | Retrieve a product using a nonexistent ID | `tests/api/products.spec.js` |
| TC-107 | API-12 | Update a product using the product API | `tests/api/products.spec.js` |

TC-107 uses a temporary product for the update test and includes cleanup logic.

### 6.3 Automation Mapping Limitations

- API-02 and API-03 have requirement references in their automated test names, but their corresponding CSV test case IDs are not explicitly identified in the automation source comments.
- The API automation source comments identify TC-101 and TC-102 as P1, while the CSV records identify them as P2. This is a priority inconsistency that requires review.
- `tests/api/brands.spec.js` contains an automated brand retrieval test without an explicit TC-ID or SRS-ID reference.
- TC-140 through TC-144 are associated with API-13 in the test case inventory. These tests cover postcode lookup validation and valid-input behavior.
- This section documents only mappings supported by the inspected automation source files. It does not claim that unlisted requirements are automated.

## 7. UI Automated Test Traceability

The latest local UI test inventory contains 22 unique scenarios across seven UI test files.

| Metric | Verified Count |
|---|---:|
| UI test files | 7 |
| Unique UI scenarios | 22 |
| Configured browser projects | 3 (Chromium, Firefox, WebKit) |
| Potential UI test executions | 66 |

The latest local UI test inventory contains 22 unique scenarios across seven UI test files.

| Test File | Test Scenarios | Scenario Count |
|---|---|---:|
| `tests/ui/homepage.spec.js` | Homepage loading, navigation, product listing, and sorting | 5 |
| `tests/ui/login.spec.js` | Login form, required-field validation, and invalid credentials | 3 |
| `tests/ui/register.spec.js` | Registration form, field validation, and country selection | 5 |
| `tests/ui/product-details.spec.js` | Product information, quantity controls, and cart interaction | 4 |
| `tests/ui/search.spec.js` | Matching search, search reset, and no-result search | 3 |
| `tests/ui/guest-checkout.spec.js` | Guest checkout flow up to payment selection | 1 |
| `tests/ui/accessibility.spec.js` | Homepage accessibility smoke test | 1 |
| **Total** | | **22** |

The UI test suite is configured to execute against three browser projects: Chromium, Firefox, and WebKit. This results in 66 potential UI test executions.

The UI test source files do not consistently contain explicit CSV test case IDs and SRS requirement references. Therefore, scenario counts should not be interpreted as complete requirement-level traceability.

The 66 figure represents potential executions based on the discovered test inventory, not the number of successfully passed tests.

## 8. Execution Evidence and Results

### 8.1 UI Automation

The latest local test inventory contains 22 UI scenarios configured for three browser projects, resulting in 66 potential UI test executions.

The following targeted execution results were recorded on 2026-12-31:

| Execution Scope | Result |
|---|---|
| Homepage UI - Chromium | 5 passed |
| Accessibility - Chromium | Passed; no violations reported |
| Accessibility - Firefox | Failed; serious axe-core list violation |
| Accessibility - WebKit | Failed; same serious axe-core list violation |

The Firefox and WebKit failures are associated with BUG-013. The failure must not be treated as a successful cross-browser accessibility result.

### 8.2 API Automation

The latest local test inventory contains 32 API test cases.

TC-027 was observed failing because the registration API accepted a malformed email address.

**Observed:** HTTP 201
**Expected:** HTTP 422
**Endpoint:** `POST /users/register`

The failed test is recorded as BUG-011.

TC-140 through TC-143 were also observed failing because the postcode lookup endpoint returned HTTP 404 instead of the expected HTTP 422. TC-144 is the valid-input positive control.

These findings are recorded as BUG-012.

**Execution reporting note:** The test inventory count and targeted execution results above should not be combined into an overall pass percentage. A new complete Playwright run is required before reporting a final suite-wide pass/fail count.

## 9. Defect Traceability

The defect summary records 13 findings: 11 UI findings and 2 API findings. All 13 findings have verified GitHub issues.

| Defect ID | Area | Test Case Reference | SRS Reference | GitHub Tracking |
|---|---|---|---|---|
| BUG-001 | Guest/customer header | Not documented | Not documented | [Issue #3](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/3) |
| BUG-002 | Guest/customer header | Not documented | Not documented | [Issue #4](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/4) |
| BUG-003 | Product catalogue | Not documented | Not documented | [Issue #5](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/5) |
| BUG-004 | Product catalogue | Not documented | Not documented | [Issue #6](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/6) |
| BUG-005 | Product details | Not documented | Not documented | [Issue #7](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/7) |
| BUG-006 | Product details | Not documented | Not documented | [Issue #8](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/8) |
| BUG-007 | Home route | Not documented | Not documented | [Issue #9](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/9) |
| BUG-008 | Favourites | Not documented | Not documented | [Issue #10](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/10) |
| BUG-009 | Registration | Not documented | Not documented | [Issue #11](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/11) |
| BUG-010 | Customer account dropdown | Not documented | Not documented | [Issue #12](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/12) |
| BUG-011 | Registration API | TC-027 | API-01 | [Issue #1](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/1) |
| BUG-012 | Postcode Lookup API | TC-140 to TC-143 | API-13 | [Issue #2](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/2) |
| BUG-013 | Homepage accessibility | A11Y-001 | NFR-09 | [Issue #13](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/13) |

The defect-to-requirement and defect-to-test mappings are included only where supporting project evidence is available. Other mappings remain undocumented rather than being inferred from defect descriptions alone.

All 13 GitHub issues are currently Open. Issue creation does not establish that a defect has been fixed or successfully retested.

## 10. Traceability Gaps and Inconsistencies

The following items remain unresolved:

| ID | Gap / Inconsistency | Required Follow-up |
|---|---|---|
| GAP-01 | FR-37 has only a P2 test case (TC-096) | Add or identify a P1 test case covering administrator order-management capabilities |
| GAP-02 | FR-38 has only a P2 test case (TC-097) | Add or identify a P1 test case covering administrator user-management capabilities |
| GAP-03 | API-05 test cases TC-101 and TC-102 are P2 in the CSV but P1 in automation comments | Resolve the priority inconsistency and review remaining filter/query coverage |
| GAP-04 | NFR-10 has only a P2 test case (TC-118) | Establish verified cross-browser compatibility coverage against the approved browser support scope |
| GAP-05 | UI automation source files do not consistently identify CSV test case IDs | Add explicit traceability references where applicable |
| GAP-06 | API-02 and API-03 automated tests lack explicit CSV test case IDs in source comments | Identify and document their corresponding test cases |
| GAP-07 | BUG-001 to BUG-010 have no verified automated test case mapping in the inspected source | Establish mappings where supporting evidence exists |
| GAP-08 | BUG-013 has an automated accessibility test reference, but browser results differ | Correct the underlying accessibility issue and perform post-fix retesting |
| GAP-09 | Defect retest records remain open | Record post-fix outcomes only after actual retesting |

## 11. Conclusion

The project has a documented traceability foundation connecting the SRS, feature inventory, test case inventory, API automation, UI automation, execution results, and defect records.

The feature inventory contains matching tags for all 47 identified P1 SRS requirements. The test case inventory contains 144 cases, including 86 P1 cases. The latest local automated test inventory contains 22 UI scenarios configured across three browsers and 32 API test cases.

Targeted UI execution on 2026-12-31 confirmed five passing homepage tests in Chromium. The accessibility smoke test passed in Chromium but failed in Firefox and WebKit due to a serious list-structure violation recorded as BUG-013.

API execution evidence identified the malformed-email registration defect (BUG-011) and postcode lookup contract discrepancy (BUG-012).

However, the RTM is not fully closed. Four P1 requirements do not have corresponding P1-priority test cases in the CSV, API-05 has a priority inconsistency, and some UI and defect mappings remain undocumented.

These limitations are explicitly recorded rather than treated as completed traceability. The matrix should be updated when the relevant mappings, evidence, or retest results are verified.

## 12. Final P1 Coverage Gap Assessment

The following four P1 requirements remain without verified P1-priority test coverage in the test case inventory.

| Requirement ID | Existing Test Case(s) | Current CSV Priority | Assessment | Status |
|---|---|---|---|---|
| FR-37 | TC-096 | P2 | Existing test coverage does not establish full administrator order-management functionality. | Open - OQ-09 |
| FR-38 | TC-097 | P2 | Existing test coverage does not establish full administrator user-management functionality. | Open - OQ-09 |
| API-05 | TC-101, TC-102 | P2 | Brand and category filtering are covered, but complete documented filtering and query coverage is not established. | Open - Partial Coverage |
| NFR-10 | TC-118 | P2 | Three browser projects are configured, but complete verified browser compatibility coverage is not established. | Open - OQ-10 |

### Assessment Decisions

1. Existing test case priorities have not been changed solely to increase P1 coverage.
2. TC-096 and TC-097 require clarification of administrator capabilities before additional tests can be defined.
3. TC-101 and TC-102 provide partial API-05 coverage. Their priority inconsistency between the CSV and automation comments must be resolved.
4. TC-118 remains P2 until browser support requirements and compatibility coverage are confirmed.
5. OQ-09 and OQ-10 remain unresolved pending project-scope confirmation.
6. These four requirements are excluded from the verified P1 coverage count until adequate P1 test coverage and supporting execution evidence are available.

**Final status:** P1 traceability is not 100%. Four P1 requirement coverage gaps remain open.
