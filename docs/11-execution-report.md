# Execution Report

- **Branch:** `module18-completion`
- **Commit SHA:** `295b712a348293693b706e889f20c793909b2a39`
- **Target:** Toolshop (`practicesoftwaretesting.com` / `api.practicesoftwaretesting.com`)

| Run | Total | Passed | Failed | Flaky / Transient | Duration | Notes |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| Run 1 | 26 | 25 | 1 | 0 | 39.3s | `TC-027` failed (`201` vs `422`, `BUG-011`) |
| Run 2 | 26 | 21 | 5 | 4 | 1.5m | `TC-027` + `Request context disposed` / 30s timeout on `TC-104`, `TC-105`, `TC-106`, `TC-107` fixture |
| Run 3 | 26 | 24 | 2 | 1 | 57.1s | `TC-027` + `chromium` homepage product listing 30s visibility timeout |

## Pass/Fail by SRS ID (Observed)
- **API-02 / API-03 / FR-17 (auth & registration):** Passed on `API-02`, `API-03`, `TC-025`, `TC-026`; `TC-027` failed all 3 runs (`BUG-011`).
- **API-04 / API-05 / API-06 / API-11 / API-12 (brands & products):** Passed in Run 1 & Run 3; flaky timeouts on `TC-104`–`TC-107` in Run 2.
- **FR-01 (homepage UI):** Passed on Chromium/Firefox/WebKit in Runs 1–2; Chromium product-listing wait timed out in Run 3.

## Flaky Test Analysis & Disposition
- **`TC-104`, `TC-105`, `TC-106`, `TC-107` (Run 2):** Transient API/fixture timeout (`Request context disposed`). Mitigation: retry/throttle API workers in CI and keep `retries: 1` (or `2`) in `playwright.config.js` for external shared environments.
- **`homepage should display product listings` — chromium (Run 3):** Transient render/API delay on `a[href*="/product/"]`. Mitigation: capture screenshot/trace artifact on failure and verify against live network latency before changing locators.