# Defect Summary

## 1. Overview

This document records the defects identified during exploratory testing of the Toolshop application, including the buggy environment at:

`https://bugs.practicesoftwaretesting.com/`

Defects are described using the actual application views rather than incorrectly labeling customer-facing pages as the admin dashboard.

Verified GitHub Issue URLs are provided where available. BUG-011 is linked to its verified issue; BUG-001 through BUG-010 remain uncreated or unverified.

## 2. Defect Inventory

| Defect ID | Area / Actual View | Defect Description | Severity | Tracking |
|---|---|---|---|---|
| BUG-001 | Guest/customer header | Navbar displays the misspelled label "Contakt" instead of "Contact". | Minor | `Not created / not verified` |
| BUG-002 | Guest/customer header | Header logo image is broken and does not render correctly. | Major | `Not created / not verified` |
| BUG-003 | Product catalogue | A-Z and Z-A sorting behavior is reversed. | Major | `Not created / not verified` |
| BUG-004 | Product catalogue | Price range slider does not filter products as expected. | Major | `Not created / not verified` |
| BUG-005 | Product details | "Add to favourites" overlaps "Add to cart", and the "Compare" control is missing. | Major | `Not created / not verified` |
| BUG-006 | Product details | Quantity increment and decrement controls fail to operate correctly. | Major | `Not created / not verified` |
| BUG-007 | Home route | Navigating to the home route loads the Contact page instead of the expected home view. | Critical | `Not created / not verified` |
| BUG-008 | Favourites | The first attempt to add a favourite displays an error; a second attempt reports that the item is already in favourites. | Major | `Not created / not verified` |
| BUG-009 | Registration | A valid first name containing a space, such as "Sumaiya Jannat", is rejected with "Invalid character." | Major | `Not created / not verified` |
| BUG-010 | Customer account dropdown | The user dropdown displays "User Data not found". | Major | `Not created / not verified` |
| BUG-011 | Registration API | `POST /users/register` returns HTTP 201 for a malformed email instead of the expected HTTP 422. | Major | https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/1 |
| BUG-012 | Postcode Lookup API | Four invalid-input requests return HTTP 404 instead of documented HTTP 422. | Medium (P2) | https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/2 |
| BUG-013 | Homepage accessibility | Firefox and WebKit report a serious list-structure violation in the homepage markup. | Major (P2, provisional) | `Not created / not verified` |

**Severity values above are provisional triage assessments.** Confirm them against the team's severity definitions before final submission.

## 3. Defect Details

### BUG-001 - Navbar Contact Label Typo

- **Actual view:** Guest/customer header.
- **Observed behavior:** The navbar displays "Contakt".
- **Expected behavior:** The contact navigation label should be spelled correctly.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-001-contact-label.png`
- **Issue:** `Not created / not verified`

### BUG-002 - Broken Header Logo

- **Actual view:** Guest/customer header.
- **Observed behavior:** The header logo image does not render correctly.
- **Expected behavior:** The configured logo should load and display correctly.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-002-logo-not-displayed.png`
- **Issue:** `Not created / not verified`

### BUG-003 - Reversed Catalogue Sorting

- **Actual view:** Product catalogue.
- **Observed behavior:** A-Z and Z-A sorting produce reversed ordering.
- **Expected behavior:** Each sorting option should arrange products in its corresponding direction.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-003-sorting-reversed.png; docs/evidence/screenshots/bugs/BUG-003-sorting-reversed-2.png`
- **Issue:** `Not created / not verified`

### BUG-004 - Price Range Filter Failure

- **Actual view:** Product catalogue.
- **Observed behavior:** Adjusting the price range slider does not filter the product results as expected.
- **Expected behavior:** The displayed products should reflect the selected price range.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-004-price-filter.png`
- **Issue:** `Not created / not verified`

### BUG-005 - Product Details Action Layout

- **Actual view:** Product details.
- **Observed behavior:** The favourites action overlaps the cart action, and the Compare control is missing.
- **Expected behavior:** Product actions should be displayed without overlap, and the specified Compare control should be available.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-005-product-buttons.png`
- **Issue:** `Not created / not verified`

### BUG-006 - Quantity Controls Failure

- **Actual view:** Product details.
- **Observed behavior:** Quantity increment/decrement controls fail.
- **Expected behavior:** The quantity controls should update the displayed quantity according to the supported application rules.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-006-quantity-controls.png`
- **Issue:** `Not created / not verified`

### BUG-007 - Incorrect Home Route Content

- **Actual view:** Home route.
- **Observed behavior:** The home route loads the Contact page.
- **Expected behavior:** The home route should display the intended home page.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-007-homepage-navigation.png`
- **Issue:** `Not created / not verified`

### BUG-008 - Inconsistent Favourite Creation

- **Actual view:** Favourites/product interaction.
- **Observed behavior:** The first click displays "Oeps, something went wrong". A subsequent attempt reports that the product is already in favourites.
- **Expected behavior:** The favourite operation should provide a consistent, accurate response and maintain the correct favourite state.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-008-favorites-error.png; docs/evidence/screenshots/bugs/BUG-008-favorites-error-2.png`
- **Issue:** `Not created / not verified`

### BUG-009 - Valid First Name Rejected

- **Actual view:** Registration.
- **Observed behavior:** The first name "Sumaiya Jannat" is rejected with "Invalid character."
- **Expected behavior:** A valid name containing a space should be handled according to the approved registration validation rules.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-009-registration-validation.png`
- **Issue:** `Not created / not verified`

### BUG-010 - Customer Dropdown Data Error

- **Actual view:** Customer account dropdown.
- **Observed behavior:** The dropdown displays "User Data not found".
- **Expected behavior:** The dropdown should display the appropriate customer account information when available.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-010-user-dropdown.png`
- **Issue:** `Not created / not verified`

### BUG-011 - Malformed Email Accepted by Registration API

- **Actual view:** Registration API.
- **Endpoint:** `POST /users/register`
- **Observed behavior:** A malformed email registration request returns HTTP 201.
- **Expected behavior:** The malformed email request should be rejected with HTTP 422, as expected by the API test.
- **Automation reference:** TC-027
- **Evidence:** Playwright execution: `TC-027` failed locally on 2026-12-29. The malformed email request returned HTTP 201 instead of the expected HTTP 422. See `test-results/api-auth-TC-027-Reject-registration-with-malformed-email-api/error-context.md`.
- **Issue:** https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/1

### BUG-012 - Postcode Lookup Returns 404 Instead of Documented 422

- **Actual view:** Postcode Lookup API.
- **Endpoint:** `GET /postcode-lookup`
- **Observed behavior:** Four invalid-input requests return HTTP 404 (`Resource not found`).
- **Expected behavior:** OpenAPI documents HTTP 422 for invalid or missing required query parameters.
- **Automation reference:** TC-140, TC-141, TC-142, TC-143.
- **Positive control:** TC-144 returns HTTP 200 for valid input.
- **Evidence:** `tests/api/catalog-and-lookup.spec.js`.
- **Status:** Open; contract discrepancy reproduced. Fix not verified.
- **Severity / Priority:** Medium / P2 (provisional).
- **Issue:** https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/2

### BUG-013 - Homepage Accessibility List Structure Violation

- **Actual view:** Homepage.
- **Observed behavior:** The axe-core accessibility scan reports a serious `list` violation in Firefox and WebKit. The affected markup contains `fieldset` elements directly inside `ul` elements, instead of permitted list children.
- **Browser scope:** Reproduced in Firefox and WebKit. Not reproduced in Chromium during the same test investigation.
- **Expected behavior:** A `ul` element should contain permitted direct children, such as `li`, `script`, or `template`. The selected accessibility smoke-test pages should have zero serious or critical automated accessibility violations, as specified by NFR-09.
- **Automation reference:** A11Y-001 (`tests/ui/accessibility.spec.js`).
- **Evidence:** Playwright axe-core execution output from 2026-12-30. The reported selectors include `.checkbox:nth-child(2) > ul > fieldset`, `.checkbox:nth-child(3) > ul > fieldset`, and `.checkbox:nth-child(4) > ul > fieldset`.
- **Status:** Open; browser-specific violation observed. Fix not verified.
- **Severity / Priority:** Major / P2 (provisional).
- **Issue:** `Not created / not verified`
## 4. Summary

A total of 13 observed findings are recorded: 11 UI findings and 2 API findings.

These are exploratory-testing observations and an API automation finding. They should not all be described as independently reproduced or fixed unless supporting evidence exists.

**Current defect status:** Open / not verified as fixed.

## 5. Retest Record

No completed retest has been verified for the defects listed below. Results are therefore recorded as **Not retested** rather than assumed to have passed or failed.

| Defect ID | Retest Date | Retest Result | Evidence |
|---|---|---|---|
| BUG-001 | N/A | Not retested | Not available |
| BUG-002 | N/A | Not retested | Not available |
| BUG-003 | N/A | Not retested | Not available |
| BUG-004 | N/A | Not retested | Not available |
| BUG-005 | N/A | Not retested | Not available |
| BUG-006 | N/A | Not retested | Not available |
| BUG-007 | N/A | Not retested | Not available |
| BUG-008 | N/A | Not retested | Not available |
| BUG-009 | N/A | Not retested | Not available |
| BUG-010 | N/A | Not retested | Not available |
| BUG-011 | N/A | Not retested | Not available |
| BUG-012 | N/A | Not retested | Automated API test results available; fix not verified |





