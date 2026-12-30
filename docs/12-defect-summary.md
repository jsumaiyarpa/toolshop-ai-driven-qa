# Defect Summary

## 1. Overview

This document records defects and quality findings identified during exploratory and automated testing of the Toolshop application, primarily using the buggy environment:

https://with-bugs.practicesoftwaretesting.com/

Defects are documented according to the actual application views and API endpoints where the issues were observed. Customer-facing pages are not incorrectly categorized as administrative views.


All 13 recorded defects and quality findings have verified GitHub issues. BUG-001 through BUG-010 and BUG-013 are tracked in GitHub Issues #3 through #13, respectively. BUG-011 and BUG-012 are tracked in GitHub Issues #1 and #2.

## 2. Defect Inventory

| Defect ID | Area / Actual View | Defect Description | Severity | Tracking |
|---|---|---|---|---|
| BUG-001 | Guest/customer header | Navbar displays the misspelled label "Contakt" instead of "Contact". | Minor | [GitHub Issue #3](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/3) |
| BUG-002 | Guest/customer header | Header logo image is broken and does not render correctly. | Major | [GitHub Issue #4](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/4) |
| BUG-003 | Product catalogue | A-Z and Z-A sorting behavior is reversed. | Major | [GitHub Issue #5](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/5) |
| BUG-004 | Product catalogue | Price range slider does not filter products as expected. | Major | [GitHub Issue #6](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/6) |
| BUG-005 | Product details | "Add to favourites" overlaps "Add to cart", and the "Compare" control is missing. | Major | [GitHub Issue #7](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/7) |
| BUG-006 | Product details | Quantity increment and decrement controls fail to operate correctly. | Major | [GitHub Issue #8](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/8) |
| BUG-007 | Home route | Navigating to the home route loads the Contact page instead of the expected home view. | Critical | [GitHub Issue #9](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/9) |
| BUG-008 | Favourites | The first attempt to add a favourite displays an error; a second attempt reports that the item is already in favourites. | Major | [GitHub Issue #10](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/10) |
| BUG-009 | Registration | A valid first name containing a space, such as "Sumaiya Jannat", is rejected with "Invalid character." | Major | [GitHub Issue #11](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/11) |
| BUG-010 | Customer account dropdown | The user dropdown displays "User Data not found". | Major | [GitHub Issue #12](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/12) |
| BUG-011 | Registration API | `POST /users/register` returns HTTP 201 for a malformed email instead of the expected HTTP 422. | Major | [GitHub Issue #1](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/1) |
| BUG-012 | Postcode Lookup API | Four invalid-input requests return HTTP 404 instead of the documented HTTP 422. | Medium | [GitHub Issue #2](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/2) |
| BUG-013 | Homepage accessibility | WebKit reports a serious list-structure violation in the homepage markup. | Major | [GitHub Issue #13](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/13) |

**Note:** Severity classifications are provisional triage assessments. They should be reviewed against the project's severity definitions before final submission. Priority and severity are separate attributes; P1/P2 priority should be recorded separately where the project uses a priority scale.


## 3. Defect Details

### BUG-001 - Navbar Contact Label Typo

- **Actual view:** Guest/customer header.
- **Observed behavior:** The navbar displays "Contakt".
- **Expected behavior:** The contact navigation label should be spelled correctly as "Contact".
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-001-contact-label.png`
- **GitHub issue:** BUG-001: [GitHub Issue #3](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/3)

### BUG-002 - Broken Header Logo

- **Actual view:** Guest/customer header.
- **Observed behavior:** The header logo image does not render correctly.
- **Expected behavior:** The configured logo should load and display correctly.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-002-logo-not-displayed.png`
- **GitHub issue:** BUG-002: [GitHub Issue #4](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/4)

### BUG-003 - Reversed Catalogue Sorting

- **Actual view:** Product catalogue.
- **Observed behavior:** A-Z and Z-A sorting produce reversed ordering.
- **Expected behavior:** Each sorting option should arrange products in its corresponding alphabetical direction.
- **Evidence:**
  - `docs/evidence/screenshots/bugs/BUG-003-sorting-reversed.png`
  - `docs/evidence/screenshots/bugs/BUG-003-sorting-reversed-2.png`
- **GitHub issue:** BUG-003: [GitHub Issue #5](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/5)

### BUG-004 - Price Range Filter Failure

- **Actual view:** Product catalogue.
- **Observed behavior:** Adjusting the price range slider does not filter the product results as expected.
- **Expected behavior:** The displayed products should reflect the selected price range.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-004-price-filter.png`
- **GitHub issue:** BUG-004: [GitHub Issue #6](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/6)

### BUG-005 - Product Details Action Layout

- **Actual view:** Product details.
- **Observed behavior:** The favourites action overlaps the cart action, and the Compare control is missing.
- **Expected behavior:** Product actions should be displayed without overlap, and the specified Compare control should be available.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-005-product-buttons.png`
- **GitHub issue:** BUG-005: [GitHub Issue #7](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/7)

### BUG-006 - Quantity Controls Failure

- **Actual view:** Product details.
- **Observed behavior:** Quantity increment and decrement controls fail to operate correctly.
- **Expected behavior:** The quantity controls should update the displayed quantity according to the supported application rules.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-006-quantity-controls.png`
- **GitHub issue:** BUG-006: [GitHub Issue #8](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/8)

### BUG-007 - Incorrect Home Route Content

- **Actual view:** Home route.
- **Observed behavior:** Navigating to the home route loads the Contact page.
- **Expected behavior:** The home route should display the intended homepage.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-007-homepage-navigation.png`
- **GitHub issue:** BUG-007: [GitHub Issue #9](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/9)

### BUG-008 - Inconsistent Favourite Creation

- **Actual view:** Favourites/product interaction.
- **Observed behavior:** The first attempt to add a product to favourites displays "Oeps, something went wrong". A subsequent attempt reports that the product is already in favourites.
- **Expected behavior:** The favourite operation should provide a consistent and accurate response while maintaining the correct favourite state.
- **Evidence:**
  - `docs/evidence/screenshots/bugs/BUG-008-favorites-error.png`
  - `docs/evidence/screenshots/bugs/BUG-008-favorites-error-2.png`
- **GitHub issue:** BUG-008: [GitHub Issue #10](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/10)

### BUG-009 - Valid First Name Rejected

- **Actual view:** Registration.
- **Observed behavior:** The first name "Sumaiya Jannat" is rejected with the validation message "Invalid character."
- **Expected behavior:** A valid name containing a space should be accepted according to the approved registration validation rules.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-009-registration-validation.png`
- **GitHub issue:** BUG-009: [GitHub Issue #11](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/11)

### BUG-010 - Customer Dropdown Data Error

- **Actual view:** Customer account dropdown.
- **Observed behavior:** The dropdown displays "User Data not found".
- **Expected behavior:** The dropdown should display the appropriate customer account information when available.
- **Evidence:** `docs/evidence/screenshots/bugs/BUG-010-user-dropdown.png`
- **GitHub issue:** BUG-010: [GitHub Issue #12](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/12)

### BUG-011 - Malformed Email Accepted by Registration API

- **Actual view:** Registration API.
- **Endpoint:** `POST /users/register`
- **Observed behavior:** A registration request containing a malformed email address returns HTTP 201.
- **Expected behavior:** The malformed email request should be rejected with HTTP 422, as specified by the API validation expectation.
- **Automation reference:** TC-027.
- **Evidence:** Playwright API test execution for TC-027. Test source: `tests/api/auth.spec.js:130`. The test failed because the malformed email request returned HTTP 201 instead of the expected HTTP 422.
- **Status:** Open; fix not verified.
- **GitHub issue:** BUG-011: [GitHub Issue #1](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/1)

### BUG-012 - Postcode Lookup Returns 404 Instead of Documented 422

- **Actual view:** Postcode Lookup API.
- **Endpoint:** `GET /postcode-lookup`
- **Observed behavior:** Four invalid-input requests return HTTP 404 (`Resource not found`).
- **Expected behavior:** The OpenAPI specification documents HTTP 422 for invalid or missing required query parameters.
- **Automation references:** TC-140, TC-141, TC-142, and TC-143.
- **Positive control:** TC-144 returns HTTP 200 for valid input.
- **Evidence:** `tests/api/catalog-and-lookup.spec.js`.
- **Status:** Open; contract discrepancy reproduced. Fix not verified.
- **Severity:** Medium (provisional).
- **Priority:** P2 (provisional).
- **GitHub issue:** BUG-012: [GitHub Issue #2](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/2)

### BUG-013 - Homepage Accessibility List Structure Violation

- **Actual view:** Homepage.
- **Observed behavior:** The latest targeted axe-core execution reports a serious `list` violation in WebKit. Three unordered list (`<ul>`) elements contain `<fieldset>` elements as direct children, violating the permitted HTML list structure.
- **Expected behavior:** Each `<ul>` should contain permitted direct child elements, such as `<li>`, `<script>`, or `<template>`. The homepage accessibility scan should not report serious or critical violations under the applicable accessibility requirement (NFR-09).
- **Automation reference:** A11Y-001 (`tests/ui/accessibility.spec.js`).
- **Browser scope (latest targeted execution, 2026-12-31):**
  - Chromium: Passed; no violations reported.
  - Firefox: Passed; no violations reported.
  - WebKit: Failed; serious `list` violation reported.
- **Affected selectors:**
  - `.checkbox:nth-child(2) > ul > fieldset`
  - `.checkbox:nth-child(3) > ul > fieldset`
  - `.checkbox:nth-child(4) > ul > fieldset`
- **Accessibility rule:** Axe rule `list`.
- **WCAG reference:** WCAG 1.3.1 - Info and Relationships.
- **Evidence:** Latest targeted Playwright execution output and Playwright HTML report generated on 2026-12-31 at 03:54:15 AM. The A11Y-001 failure attachment records a serious axe-core `list` violation caused by `<fieldset>` elements appearing as direct children of `<ul>` elements.
- **Status:** Open; reproduced in WebKit during the latest targeted execution. Fix not verified.
- **Severity:** Major (provisional).
- **Priority:** P2 (provisional).
- **GitHub issue:** BUG-013: [GitHub Issue #13](https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/13)

## 4. Summary

A total of **13 findings** are currently recorded:

- **11 UI findings:** BUG-001 through BUG-010 and BUG-013.
- **2 API findings:** BUG-011 and BUG-012.

The inventory includes exploratory-testing observations and findings confirmed through automated testing. The evidence and verification status should be considered individually; the presence of an entry does not mean that every finding has been independently reproduced through automation or fixed.

All 13 findings have verified GitHub issue links and are currently tracked as Open.

**Overall defect status:** Open; no completed fixes have been verified in this record.

## 5. Retest Record

No completed post-fix retest has been performed for the recorded defects. Initial reproduction and automated execution evidence are documented under the corresponding defect details. All defects remain open, and their fixes have not been verified.

| Defect ID | Post-fix Retest Date | Retest Result | Evidence |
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
| BUG-011 | N/A | Not retested | TC-027 initial execution evidence |
| BUG-012 | N/A | Not retested | TC-140 to TC-144 initial execution evidence |
| BUG-013 | N/A | Not retested | A11Y-001 initial execution evidence |
