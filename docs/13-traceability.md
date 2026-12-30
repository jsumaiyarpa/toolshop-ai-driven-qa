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
| GitHub Issue | GitHub Issues #1 and #2 | Tracking for BUG-011 and BUG-012 |

### 2.1 Verified Inventory Counts

| Metric | Verified Count |
|---|---:|
| Total test cases in CSV | 144 |
| P1 test cases in CSV | 86 |
| P1 requirements in SRS | 47 |
| Unique SRS IDs referenced by P1 test cases | 46 |
| P1 feature tags | 47 |
| Documented defects | 11 |
| UI test executions across three browsers | 33 |
| API test executions | 17 |
| Passed API executions | 16 |
| Failed API executions | 1 |

**Requirement count clarification:** The SRS extraction identifies 47 P1 requirements. An earlier handoff note stated 46. This RTM uses the verified SRS count of 47.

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

- API-02 and API-03 have requirement references in test names but no explicit CSV test case IDs in the source comments.
- The API automation source comments identify TC-101 and TC-102 as P1, while the CSV records identify them as P2.
- `tests/api/brands.spec.js` contains no matching TC, API, FR, or NFR references in the inspected source.
- This section documents only mappings explicitly found in the inspected API test source files. It does not claim that unlisted requirements are automated.

## 7. UI Automated Test Traceability

The UI automation suite contains the following test scenarios:

| Test File | Test Scenarios | Scenario Count |
|---|---|---:|
| `tests/ui/homepage.spec.js` | Page loading, navigation links, product listings | 3 |
| `tests/ui/login.spec.js` | Login form and fields, empty validation, invalid credentials | 3 |
| `tests/ui/register.spec.js` | Registration form and fields, required-field validation | 2 |
| `tests/ui/product-details.spec.js` | Product information, quantity interaction, add-to-cart interaction | 3 |
| **Total** | | **11** |

The UI test source files do not currently contain explicit TC-ID or SRS-ID references. Therefore, the scenarios are documented by test file and behavior rather than assigned unverified test case mappings.

## 8. Execution Evidence and Results

### 8.1 UI Automation

| Execution Scope | Result |
|---|---:|
| Chromium | Passed |
| Firefox | Passed |
| WebKit | Passed |
| Total executions | 33 passed |

The 11 UI scenarios were executed across three browser projects, resulting in 33 passing test executions.

### 8.2 API Automation

| Metric | Result |
|---|---:|
| Total test executions | 17 |
| Passed | 16 |
| Failed | 1 |
| Failed test | TC-027 |
| Overall result | 16/17 passed |

TC-027 failed because the registration API accepted a malformed email address.

**Observed:** HTTP 201
**Expected:** HTTP 422
**Endpoint:** `POST /users/register`

The failed test is recorded as BUG-011.

## 9. Defect Traceability

The defect summary records 11 observed defects. Only BUG-011 currently has an explicit automated test case and SRS requirement mapping in the inspected project artifacts.

| Defect ID | Area | Test Case Reference | SRS Reference | Tracking Status |
|---|---|---|---|---|
| BUG-001 | Guest/customer header | Not documented | Not documented | Issue URL placeholder |
| BUG-002 | Guest/customer header | Not documented | Not documented | Issue URL placeholder |
| BUG-003 | Product catalogue | Not documented | Not documented | Issue URL placeholder |
| BUG-004 | Product catalogue | Not documented | Not documented | Issue URL placeholder |
| BUG-005 | Product details | Not documented | Not documented | Issue URL placeholder |
| BUG-006 | Product details | Not documented | Not documented | Issue URL placeholder |
| BUG-007 | Home route | Not documented | Not documented | Issue URL placeholder |
| BUG-008 | Favourites | Not documented | Not documented | Issue URL placeholder |
| BUG-009 | Registration | Not documented | Not documented | Issue URL placeholder |
| BUG-010 | Customer account dropdown | Not documented | Not documented | Issue URL placeholder |
| BUG-011 | Registration API | TC-027 | API-01 | GitHub Issue #1 |
| BUG-012 | Postcode Lookup API | TC-140 to TC-143 | API-10 | GitHub Issue #2 |

BUG-011 GitHub tracking:
https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/1

BUG-012 GitHub tracking:
https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/2

The other defect-to-requirement mappings remain undocumented. No SRS or test case association is inferred from the defect description alone.

## 10. Traceability Gaps and Inconsistencies

The following items remain unresolved:

| ID | Gap / Inconsistency | Required Follow-up |
|---|---|---|
| GAP-01 | FR-37 has only a P2 test case (TC-096) | Add or identify a P1 test case |
| GAP-02 | FR-38 has only a P2 test case (TC-097) | Add or identify a P1 test case |
| GAP-03 | API-05 test cases TC-101 and TC-102 provide partial coverage and remain P2 | Review remaining documented filter and query-body coverage |
| GAP-04 | NFR-10 has only a P2 test case (TC-118); browser support scope remains unconfirmed | Resolve OQ-10 and establish verified compatibility coverage |
| GAP-05 | UI automation source files do not identify CSV test case IDs | Add explicit traceability references |
| GAP-06 | API-02 and API-03 automated tests lack explicit CSV test case IDs | Identify and document their corresponding test cases |
| GAP-07 | BUG-001 to BUG-010 lack verified SRS and test case mappings | Establish mappings where supporting evidence exists |
| GAP-08 | BUG-001 to BUG-010 and BUG-013 still lack verified issue URLs; BUG-011 and BUG-012 are linked | Add verified issue and evidence references where available |
| GAP-09 | Defect retest records are placeholders | Record retest outcomes only after actual retesting |

## 11. Conclusion

The project has a documented traceability foundation connecting the SRS, feature inventory, test case inventory, API automation, UI automation, execution results, and defect records.

The feature inventory contains matching tags for all 47 identified P1 SRS requirements. The test case inventory contains 144 cases, including 86 P1 cases. UI automation achieved 33 passing executions across Chromium, Firefox, and WebKit. API automation achieved 16 passes and one failure, with TC-027 identifying the malformed-email validation defect tracked as BUG-011.

However, the RTM is not fully closed. Four P1 requirements do not have corresponding P1-priority test cases in the CSV, API-05 has a priority inconsistency, and some UI and defect mappings remain undocumented.

These limitations are explicitly recorded rather than treated as completed traceability. The matrix should be updated when the relevant mappings, evidence, or retest results are verified.


## 12. Final P1 Coverage Gap Assessment

The following four P1 requirements remain without verified P1 test coverage.

| Requirement ID | Existing Test Case(s) | Current Priority | Assessment | Status |
|---|---|---|---|---|
| FR-37 | TC-096 | P2 | Only verifies access to the admin order-management section. Order listing, filtering, and management actions are not verified. | Open - OQ-09 |
| FR-38 | TC-097 | P2 | Only verifies access to the admin user-management section. User listing, management actions, and unauthorized access are not fully verified. | Open - OQ-09 |
| API-05 | TC-101, TC-102 | P2 | Brand and category filters are covered, but complete documented filter and query-body coverage is not established. | Open - Partial Coverage |
| NFR-10 | TC-118 | P2 | Chromium, Firefox, and WebKit are configured for UI execution, but dedicated compatibility coverage and verified browser results are not established. | Open - OQ-10 |

### Assessment Decisions

1. Existing test case priorities have not been changed solely to increase P1 coverage.
2. TC-096 and TC-097 require clarification of administrator capabilities before additional tests can be defined.
3. TC-101 and TC-102 provide partial API-05 coverage only.
4. TC-118 remains P2 until browser support requirements and compatibility coverage are confirmed.
5. OQ-09 and OQ-10 remain unresolved pending project-scope confirmation.
6. These four requirements are excluded from the verified P1 coverage count until adequate test evidence is available.

**Final status:** P1 traceability is not 100%. Four P1 requirement gaps remain open.




