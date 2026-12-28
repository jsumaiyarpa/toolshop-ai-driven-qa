# Requirements Traceability Notes

## 1. Purpose

This document records the traceability approach for the Toolshop Full AI-Driven QA Project.

The traceability chain is:

**SRS Requirement → Acceptance Scenario → Test Case → Automated Test → Execution Evidence → Defect (if applicable)**

Each test should reference an existing SRS requirement. Automated tests should retain a traceable reference to their corresponding test case.

## 2. Requirement Coverage

The project handoff identifies 46 P1 requirement IDs as the required RTM scope.

The actual 46 IDs and their complete mappings must be verified against `docs/01-srs.md`. They are not reproduced here because the complete requirement inventory is not available in this handoff.

| Traceability Item | Expected Source | Verification |
|---|---|---|
| Requirement ID | `docs/01-srs.md` | Confirm exact ID and priority |
| Acceptance Scenario | `features/*.feature` | Confirm matching requirement tag |
| Manual Test Case | `docs/10-test-cases.csv` or approved test-case artifact | Confirm SRS ID reference |
| Automated Test | Playwright test files | Confirm test-case reference |
| Execution Evidence | Playwright reports and screenshots | Confirm actual execution |
| Defect | `docs/12-defect-summary.md` and GitHub Issues | Confirm issue exists and URL is valid |

## 3. Traceability Rules

1. Every test case must reference a valid SRS ID.
2. Every acceptance scenario should identify its applicable requirement.
3. Every automated test should reference its test case ID.
4. Execution results must be based on actual Playwright output.
5. Defect references must use real, verified issue URLs.
6. Unresolved requirements must remain marked `[VERIFY]`.
7. Missing traceability must be recorded as a gap, not silently assumed complete.

## 4. P1 Requirement Verification

Required P1 requirement count: **46** (as specified in the project handoff).

Verification status: **Pending local inspection**.

Before claiming full P1 coverage:

- Extract all P1 IDs from the approved SRS.
- Confirm that exactly 46 applicable P1 IDs exist.
- Match every ID to an acceptance scenario.
- Match every ID to at least one test case where applicable.
- Match automated coverage where required.
- Identify untested or partially covered requirements.

## 5. Known Traceability References

| Reference | Related Requirement / Test | Note |
|---|---|---|
| TC-027 | Registration API requirement - exact SRS ID to verify | Persistent API validation failure; BUG-011 |
| BUG-001–BUG-010 | UI requirement IDs to verify | Exploratory findings; map each to its exact SRS ID |
| TC-104–TC-107 | Exact SRS IDs to verify | Fixture instability; not automatically an application defect |

## 6. Coverage Reporting

Do not report 100% coverage until the actual requirement IDs, acceptance scenarios, test cases, and automation references have been checked.

| Coverage Metric | Result |
|---|---|
| Required P1 IDs | 46 |
| Verified P1 IDs | `<count>` |
| P1 IDs with acceptance scenarios | `<count>` |
| P1 IDs with test cases | `<count>` |
| P1 IDs with automated tests | `<count>` |
| Uncovered P1 IDs | `<count>` |

## 7. Conclusion

The traceability structure supports requirement-to-test mapping and defect investigation. Final coverage percentages depend on verification of the actual SRS, feature files, test-case inventory, and Playwright test references.