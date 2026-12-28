# QA Strategy v2 — Toolshop

## 1. Risk Matrix
| Risk ID | Area | Impact | Likelihood | Priority | Mitigation | SRS Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| R-01 | Auth & token handling | High | Medium | P1 | API + UI auth checks, secret redaction | FR-AUTH-02 |
| R-02 | Cart & checkout totals | High | Medium | P1 | Cross-check UI summary vs API invoice | FR-CHK-01 |
| R-03 | Catalog sort/filter drift | Medium | High | P2 | Parametrized UI + API assertions | FR-CAT-01 |
| R-04 | Favorites race/duplicates | Medium | Medium | P2 | Idempotency & cleanup fixtures | FR-FAV-01 |
| R-05 | Cross-browser UI layout | Medium | Medium | P2 | Chromium, Firefox, WebKit runs | NFR-COMPAT-01 |
| R-06 | Accessibility regressions | Medium | Low | P2 | Automated axe smoke checks | NFR-A11Y-01 |

## 2. Test Mix & Scope
- **API tests:** Contract, auth, CRUD, negative/boundary checks (30+ target for Toolshop).
- **UI tests:** Critical journeys, data isolation, axe smoke across Chromium, Firefox, WebKit (40+ target).
- **Exploratory / Bug hunting:** Separate target (`bugs.practicesoftwaretesting.com`) for defect evidence.

## 3. Entry, Exit & Suspension Criteria
- **Entry:** Base URLs reachable, `.env` / GitHub Secrets configured, seed/cleanup account verified.
- **Exit:** 100% P1 traceability, CI green on final commit, all P1 tests passing, defects documented with links.
- **Suspension:** Auth service down, environment blocks test isolation, or secrets detected in repo.

## 4. Review Decisions (STRATEGY-R1)
- Accepted: Separate UI/API test suites and API-driven test cleanup.
- Rejected: Running destructive tests against shared/public accounts (reason: breaks data isolation).