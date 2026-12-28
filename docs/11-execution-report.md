# Execution Report

- Branch: `module18-completion`
- Commit SHA: `295b712a348293693b706e889f20c793909b2a39`
- Target: Toolshop (`practicesoftwaretesting.com` / `api.practicesoftwaretesting.com`)

| Run | Total | Passed | Failed | Flaky / Transient | Duration | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Run 1 | 26 | 25 | 1 | 0 | 39.3s | `TC-027` failed (`201` vs `422`, `BUG-011`) |
| Run 2 | 26 | 21 | 5 | 4 | 1.5m | `TC-027` + `Request context disposed` / 30s timeout on `TC-104`, `TC-105`, `TC-106`, `TC-107` fixture |
| Run 3 | 26 | 24 | 2 | 1 | 57.1s | `TC-027` + `chromium` homepage product listing 30s visibility timeout |

## Defect & Flaky Notes
- `TC-027` (`tests/api/auth.spec.js:130`): Known defect `BUG-011` (`201` instead of `422`).
- `TC-104`, `TC-105`, `TC-106`, `TC-107` (Run 2): Transient `Request context disposed` timeout under parallel load.
- `homepage should display product listings` — `chromium` (Run 3): Transient 30s timeout waiting for `a[href*="/product/"]`.
```[cite: 9, 24, 25]

### 2. Paste into `docs\12-defect-summary.md`
```markdown
# Defect Summary

| ID | SRS Ref | Severity | GitHub Issue | Summary | Screenshot |
| :--- | :--- | :--- | :--- | :--- | :--- |
| BUG-001 | FR-02 | Low | `<issue-url>` | Navbar shows `Contakt` typo | `docs/evidence/screenshots/bugs/BUG-001-contact-label.png` |
| BUG-002 | FR-01 | Medium | `<issue-url>` | Header logo image broken | `docs/evidence/screenshots/bugs/BUG-002-logo-not-displayed.png` |
| BUG-003 | FR-07 | Medium | `<issue-url>` | Name sort A-Z / Z-A reversed | `docs/evidence/screenshots/bugs/BUG-003-sorting-reversed.png` |
| BUG-004 | FR-06 | Medium | `<issue-url>` | Price range slider fails to filter | `docs/evidence/screenshots/bugs/BUG-004-price-filter.png` |
| BUG-005 | FR-10 | Medium | `<issue-url>` | Add to favourites overlaps Add to cart; Compare missing | `docs/evidence/screenshots/bugs/BUG-005-product-buttons.png` |
| BUG-006 | FR-10 | Medium | `<issue-url>` | Quantity `+` / `-` buttons fail | `docs/evidence/screenshots/bugs/BUG-006-quantity-controls.png` |
| BUG-007 | FR-02 | High | `<issue-url>` | Home route loads Contact page | `docs/evidence/screenshots/bugs/BUG-007-homepage-navigation.png` |
| BUG-008 | FR-12 | Medium | `<issue-url>` | First favorite click errors; second says already in favorites | `docs/evidence/screenshots/bugs/BUG-008-favorites-error.png` |
| BUG-009 | FR-18 | High | `<issue-url>` | Valid First Name rejected as invalid character | `docs/evidence/screenshots/bugs/BUG-009-registration-validation.png` |
| BUG-010 | FR-02 | Medium | `<issue-url>` | User dropdown shows `User Data not found` | `docs/evidence/screenshots/bugs/BUG-010-user-dropdown.png` |
| BUG-011 | API-01 | High | `<issue-url>` | `POST /users/register` accepts malformed email (`201` vs `422`) | Playwright failure trace (`TC-027`) |
```[cite: 1, 2, 9, 24]

### 3. Paste into `docs\14-test-summary.md`
```markdown
# Test Summary Report

- Latest suite (3 runs on `295b712a348293693b706e889f20c793909b2a39`): 25/26, 21/26, and 24/26 passed.
- Open defects: `BUG-001` through `BUG-011` (see `docs/12-defect-summary.md`).
- Go / No-Go: Hold release for `BUG-011` and `BUG-007`/`BUG-009` fixes; automation pipeline documented with known defect.

## AI Catch Examples
1. Hardcoded product IDs in `TC-107` caused `500` on create; caught by switching to live lookup IDs.
2. `@P1` grep filter matched zero tests; caught by inspecting real test titles.
3. Initial RTM draft missed `API-04` spec mapping; caught against `playwright test --list`.
4. Overly broad status assumptions on `TC-027` masked `201` vs `422` defect.
5. Parallel Run 2 timeouts exposed `Request context disposed` behavior under load.
```[cite: 1, 2, 9, 24, 25]

### 4. Paste into `README.md` (top block)
```markdown
# Toolshop AI-Driven QA

- App: Toolshop (`https://practicesoftwaretesting.com`, API `https://api.practicesoftwaretesting.com`, buggy target `https://bugs.practicesoftwaretesting.com`)
- AI Tool & Model: `<your-ai-tool-and-model>`
- Setup: `npm ci` && `npx playwright install --with-deps` && copy `.env.example` to `.env`
- Run: `npx playwright test` (report: `npx playwright show-report`)
- 5-Minute Demo Video: `<your-video-link>`
```[cite: 9]

### 5. Paste into PowerShell
```powershell
git add README.md docs\11-execution-report.md docs\12-defect-summary.md docs\13-traceability.md docs\14-test-summary.md
git commit -m "docs: complete execution report, defect summary, RTM, summary, and README"
git checkout main
git merge module18-completion
git push origin main
```[cite: 9, 25]

### 6. Paste into GitHub Actions Secrets (Settings -> Secrets and variables -> Actions)
- `BASE_URL`: `[https://practicesoftwaretesting.com](https://practicesoftwaretesting.com)`
- `API_URL`: `[https://api.practicesoftwaretesting.com](https://api.practicesoftwaretesting.com)`
- `TEST_USER_EMAIL`: `<your-test-account-email>`
- `TEST_USER_PASSWORD`: `<your-test-account-password>`[cite: 9]

### 7. Paste into Your Class Group (after CI finishes and video link is in `README.md`)
```text
Module 18 Submission — Toolshop AI-Driven QA: <your-public-github-repo-url>
```[cite: 9]