# Test Plan — Toolshop AI-Driven QA

- **Scope:** Web UI (`practicesoftwaretesting.com`) and REST API (`api.practicesoftwaretesting.com`); defect hunting documented separately on the buggy instance.
- **Test Levels:** API contract/integration tests, Playwright UI functional/E2E tests, data-isolation checks, axe accessibility smoke checks.
- **Environments:** Local dev/test (`.env`), GitHub Actions CI (GitHub Secrets).
- **Roles & Responsibilities:** QA Lead/Engineer (SRS review, test design, triage, CI maintenance); AI (drafting under `AGENTS.md` rules).
- **Schedule & Milestones:** Part A & B artifacts -> 3x CI/local execution -> Defect linking -> RTM & Summary -> 5-min demo.
- **Risks & Mitigations:** Flaky locators (use role/test-id locators + web-first assertions); orphaned test data (API teardown in fixtures).
- **Entry / Exit / Suspension:** Mirrors `docs/07-qa-strategy.md`.
- **Deliverables:** `docs/08-test-plan.md`, `docs/09-acceptance/*.feature`, `docs/10-test-cases.csv`, `tests/`, `.github/workflows/tests.yml`, `docs/11-execution-report.md`, `docs/12-defect-summary.md`, `docs/13-traceability.md`, `docs/14-test-summary.md`.