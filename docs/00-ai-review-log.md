
# AI Review Log

## Purpose

This document records independent reviews of AI-generated project artifacts.

The purpose is to identify incorrect assumptions, omissions, ambiguity, technical inaccuracies, and other quality issues.

## Review Records

### 1. SRS Review

| Review ID | Artifact | Finding ID | Issue | Severity | Decision | Correction / Rationale | Verification Status |
|---|---|---|---|---|---|---|---|
| SRS-R1 | SRS v1.0 | SRS-R1-01 | Navigation destinations were not sufficiently specific. | Medium | Changed | Clarified observed navigation items and their destinations. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-02 | Homepage and catalogue search have similar criteria. | Medium | Rejected | Retained both because they represent separate search entry points. | Closed - No change |
| SRS-R1 | SRS v1.0 | SRS-R1-04 | Available filtering and sorting options need live verification. | Medium | Rejected | Retained current wording; verification deferred to A7. | Closed - Deferred to A7 |
| SRS-R1 | SRS v1.0 | SRS-R1-05 | Guest and authenticated cart behaviour was not distinguished. | High | Accepted | Specified expected cart behaviour separately for guest and authenticated users. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-06 | Guest favourite behaviour was not specified. | Medium | Rejected | Retained the requirement and used OQ-03 for unresolved guest behaviour. | Closed - No change |
| SRS-R1 | SRS v1.0 | SRS-R1-07 | Cart calculation and quantity validation criteria were vague. | High | Changed | Clarified criteria using documented business rules and verified quantity limits. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-08 | UI registration fields and API-required fields were not distinguished. | High | Changed | Separated observed UI fields from API contract requirements. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-12 | Checkout stage outcomes were insufficiently specific. | High | Accepted | Defined observable checkout stage outcomes using application evidence and API contracts. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-14 | Administrative capabilities lacked sufficient verification evidence. | High | Changed | Marked unverified administrative capabilities for live verification. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-15 | The relationship between UI order management and API invoice resources was unclear. | High | Changed | Clarified the mapping between observed UI terminology and documented API resources. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-16 | Administrator shopping and checkout support was not confirmed. | High | Accepted | Kept the behaviour subject to verification without presenting it as confirmed. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-19 | Registration field constraints were not repeated in the API requirement. | Medium | Rejected | Retained the schema reference to avoid unnecessary duplication of OpenAPI constraints. | Closed - No change |
| SRS-R1 | SRS v1.0 | SRS-R1-20 | Token response fields were not individually listed. | Low | Rejected | Retained the TokenResponse schema reference. | Closed - No change |
| SRS-R1 | SRS v1.0 | SRS-R1-22 | Pagination response fields were not individually listed. | Medium | Rejected | Retained the documented paginated response schema reference. | Closed - No change |
| SRS-R1 | SRS v1.0 | SRS-R1-23 | Product filtering parameters were not explicitly listed. | High | Accepted | Specified documented filtering parameters for GET and QUERY operations. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-25 | Cart operations lacked operation-specific expected outcomes. | High | Changed | Clarified expected outcomes for cart creation, addition, retrieval, quantity update, item removal, and cart deletion. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-27 | Guest invoice required fields were not sufficiently specific. | High | Accepted | Specified documented billing, payment, cart, and guest identity requirements. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-29 | Additional HTTP response status codes were suggested for product retrieval. | Low | Rejected | Retained existing positive and negative response criteria; OpenAPI contract will guide test design. | Closed - No change |
| SRS-R1 | SRS v1.0 | SRS-R1-30 | Product CRUD contract details were too generic. | High | Changed | Clarified request, response, and authorization expectations for each documented operation. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-33 | Three consecutive test runs were used as an application reliability target. | High | Accepted | Separated the project test exit criterion from the application's reliability requirement. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-35 | Role-specific authorization rules were not sufficiently defined. | High | Accepted | Clarified expected customer and administrator permissions using verified evidence. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-36 | Application data protection and QA credential-handling rules were mixed. | Medium | Changed | Separated application security expectations from project-level test data handling rules. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-42 | Data consistency and user isolation were combined in a broad requirement. | Medium | Accepted | Defined separate measurable criteria for shopping data consistency and user data isolation. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-43 | Administrator workflow support was assumed without complete permission evidence. | High | Changed | Retained the behaviour as an assumption until administrative capabilities and permissions are verified. | Pending |
| SRS-R1 | SRS v1.0 | SRS-R1-45 | Proposed NFR thresholds were flagged as unapproved. | Low | Rejected | Retained the existing provisional-target note and approval requirement. | Closed - No change |
| SRS-R1 | SRS v1.0 | SRS-R1-48 | Evidence sources were not directly mapped to individual requirements. | Medium | Accepted | Added relevant evidence IDs or screenshot references to applicable requirements. | Pending |

### 2. Test Plan Review

| Review ID | Artifact | Finding ID | Issue | Severity | Decision | Correction / Rationale | Verification Status |
|---|---|---|---|---|---|---|---|
| B1-R1 | Test Plan | B1-R1-01 | P1 exit criteria do not explicitly state end-to-end traceability through acceptance scenarios, test cases, automation, and execution status. | Medium | Accepted | Deferred the explicit end-to-end P1 traceability check to the final project traceability review. No test plan change at this stage. | Pending - Final project review |
| B1-R1 | Test Plan | B1-R1-02 | Schedule phases do not include estimated durations. | Low | Rejected | No approved project timeline is available. Adding estimates would introduce unsupported dates or durations. | Closed - No change |
| B1-R1 | Test Plan | B1-R1-03 | Risk table does not include likelihood scoring. | Low | Rejected | B1 requires risks and mitigations. Impact × likelihood scoring is covered by the A10 QA strategy requirement. | Closed - No change |

### 3. Gherkin Acceptance Scenario Review

| Review ID | Artifact | Finding ID | Issue | Severity | Decision | Correction / Rationale | Verification Status |
|---|---|---|---|---|---|---|---|
| B2-R1 | Gherkin acceptance scenarios | B2-R1-01 | Guest favourites scenario title implied that guest access is restricted, although the behaviour remains unresolved in OQ-03. | Medium | Changed | Renamed the scenario to 'Observe guest favourite behavior'. The steps record the observed authentication requirement and response without assuming the expected outcome. | Closed - Wording corrected and verified |

### 4. QA Strategy Review

#### QA Strategy v1

| Review ID | Artifact | Finding ID | Issue | Severity | Decision | Correction / Rationale | Verification Status |
|---|---|---|---|---|---|---|---|
| STRATEGY-R1 | QA Strategy v1 | STRATEGY-R1-01 | Risk priorities were assigned without a defined Impact × Likelihood scoring method. | High | Changed | Introduced a 1-3 scoring scale and explicit P1-P3 score mapping; recalculated all risk priorities. | Updated in v2 |
| STRATEGY-R1 | QA Strategy v1 | STRATEGY-R1-02 | Risk references used identifiers that do not exist in the SRS. | High | Accepted | Replaced invalid references with actual FR, API, and NFR identifiers from the SRS. | Updated in v2 |
| STRATEGY-R1 | QA Strategy v1 | STRATEGY-R1-03 | Registration and input validation risks were not represented separately in the risk matrix. | High | Accepted | Added a dedicated P1 risk covering malformed, missing, duplicate, and boundary input validation. | Updated in v2 |
| STRATEGY-R1 | QA Strategy v1 | STRATEGY-R1-04 | The strategy did not distinguish unique test cases from browser-specific test executions. | Medium | Changed | Documented 11 unique UI scenarios, 17 unique API tests, and 50 discovered executions separately. | Updated in v2 |
| STRATEGY-R1 | QA Strategy v1 | STRATEGY-R1-05 | Entry criteria used vague statements such as account verification without measurable checks. | Medium | Changed | Specified URL/API response checks, authentication verification, cleanup verification, and dependency readiness. | Updated in v2 |
| STRATEGY-R1 | QA Strategy v1 | STRATEGY-R1-06 | Exit criteria did not explicitly require three full-suite runs or explain flaky tests. | High | Accepted | Added three full-suite executions and a requirement to fix or explicitly quarantine flaky tests. | Updated in v2 |
| STRATEGY-R1 | QA Strategy v1 | STRATEGY-R1-07 | Running every UI test on all three browsers was implied, although the project specifically requires P1 UI tests across Chromium, Firefox, and WebKit. | Low | Rejected | Retained the narrower requirement: P1 UI journeys must pass on all three required browser projects. This avoids unnecessary expansion of the browser matrix. | Closed - No change to scope |
| STRATEGY-R1 | QA Strategy v1 | STRATEGY-R1-08 | Performance/load testing with k6 could be treated as a mandatory release gate despite being identified as a bonus task. | Low | Rejected | Kept k6 outside the required baseline unless separately approved; mandatory performance requirements remain traceable to the SRS. | Closed - No change to scope |

#### QA Strategy v2

| Review ID | Artifact | Finding ID | Issue | Severity | Decision | Correction / Rationale | Verification Status |
|---|---|---|---|---|---|---|---|
| STRATEGY-R1 | QA Strategy v2 | STRATEGY-R1-09 | The risk scoring table does not explicitly distinguish the Impact scale from the Likelihood scale. | Low | Changed | Clarified that both dimensions independently use Low=1, Medium=2, and High=3 before multiplication. | Updated in v2 |
| STRATEGY-R1 | QA Strategy v2 | STRATEGY-R1-10 | The strategy does not define when risk ratings must be reassessed after new evidence or application changes. | Medium | Accepted | Added a reassessment rule covering newly discovered P1 defects, repeated CI failures, significant application changes, and failed mitigations. | Updated in v2 |

## Review Principles

1. Review AI-generated content independently.
2. Identify specific issues rather than making vague comments.
3. Classify findings by severity.
4. Record whether each finding was accepted, changed, or rejected.
5. Explain why rejected suggestions were not used.
6. Verify corrected artifacts before marking findings closed.

## Review Summary

- Total findings: 40
- Accepted findings: 10
- Changed findings: 18
- Rejected findings: 12
- Pending verification: 19
