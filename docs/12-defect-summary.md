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

**Severity values above are provisional triage assessments.** Confirm them against the team's severity definitions before final submission.

## 3. Defect Details

### BUG-001 - Navbar Contact Label Typo

- **Actual view:** Guest/customer header.
- **Observed behavior:** The navbar displays "Contakt".
- **Expected behavior:** The contact navigation label should be spelled correctly.
- **Evidence:** `Not attached / not verified`
- **Issue:** `Not created / not verified`

### BUG-002 - Broken Header Logo

- **Actual view:** Guest/customer header.
- **Observed behavior:** The header logo image does not render correctly.
- **Expected behavior:** The configured logo should load and display correctly.
- **Evidence:** `Not attached / not verified`
- **Issue:** `Not created / not verified`

### BUG-003 - Reversed Catalogue Sorting

- **Actual view:** Product catalogue.
- **Observed behavior:** A-Z and Z-A sorting produce reversed ordering.
- **Expected behavior:** Each sorting option should arrange products in its corresponding direction.
- **Evidence:** `Not attached / not verified`
- **Issue:** `Not created / not verified`

### BUG-004 - Price Range Filter Failure

- **Actual view:** Product catalogue.
- **Observed behavior:** Adjusting the price range slider does not filter the product results as expected.
- **Expected behavior:** The displayed products should reflect the selected price range.
- **Evidence:** `Not attached / not verified`
- **Issue:** `Not created / not verified`

### BUG-005 - Product Details Action Layout

- **Actual view:** Product details.
- **Observed behavior:** The favourites action overlaps the cart action, and the Compare control is missing.
- **Expected behavior:** Product actions should be displayed without overlap, and the specified Compare control should be available.
- **Evidence:** `Not attached / not verified`
- **Issue:** `Not created / not verified`

### BUG-006 - Quantity Controls Failure

- **Actual view:** Product details.
- **Observed behavior:** Quantity increment/decrement controls fail.
- **Expected behavior:** The quantity controls should update the displayed quantity according to the supported application rules.
- **Evidence:** `Not attached / not verified`
- **Issue:** `Not created / not verified`

### BUG-007 - Incorrect Home Route Content

- **Actual view:** Home route.
- **Observed behavior:** The home route loads the Contact page.
- **Expected behavior:** The home route should display the intended home page.
- **Evidence:** `Not attached / not verified`
- **Issue:** `Not created / not verified`

### BUG-008 - Inconsistent Favourite Creation

- **Actual view:** Favourites/product interaction.
- **Observed behavior:** The first click displays "Oeps, something went wrong". A subsequent attempt reports that the product is already in favourites.
- **Expected behavior:** The favourite operation should provide a consistent, accurate response and maintain the correct favourite state.
- **Evidence:** `Not attached / not verified`
- **Issue:** `Not created / not verified`

### BUG-009 - Valid First Name Rejected

- **Actual view:** Registration.
- **Observed behavior:** The first name "Sumaiya Jannat" is rejected with "Invalid character."
- **Expected behavior:** A valid name containing a space should be handled according to the approved registration validation rules.
- **Evidence:** `Not attached / not verified`
- **Issue:** `Not created / not verified`

### BUG-010 - Customer Dropdown Data Error

- **Actual view:** Customer account dropdown.
- **Observed behavior:** The dropdown displays "User Data not found".
- **Expected behavior:** The dropdown should display the appropriate customer account information when available.
- **Evidence:** `Not attached / not verified`
- **Issue:** `Not created / not verified`

### BUG-011 - Malformed Email Accepted by Registration API

- **Actual view:** Registration API.
- **Endpoint:** `POST /users/register`
- **Observed behavior:** A malformed email registration request returns HTTP 201.
- **Expected behavior:** The malformed email request should be rejected with HTTP 422, as expected by the API test.
- **Automation reference:** TC-027
- **Evidence:** `Not attached / not verified`
- **Issue:** https://github.com/jsumaiyarpa/toolshop-ai-driven-qa/issues/1

## 4. Summary

A total of 11 observed defects are recorded in this document.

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
