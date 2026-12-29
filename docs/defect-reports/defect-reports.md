# Toolshop Defect Reports



## 1. Overview



**Project:** Toolshop AI-Driven QA Project  

**Application:** https://with-bugs.practicesoftwaretesting.com/  

**Reference Application:** https://practicesoftwaretesting.com/  

**Evidence Source:** `bugsFound_project18.pdf`



This document records the initial defects identified during exploratory testing of the Toolshop application. Each finding includes its observed behavior, reproduction outline, expected behavior, actual behavior, severity, priority, and evidence reference.



**Current Verification Status:** Initial Finding - Retesting Required



\---



## 2. Defect Summary



| Defect ID | Title | Module | Severity | Priority | Status |

|---|---|---|---|---|---|

| BUG-001 | Incorrect Contact Navigation Label | Navigation | Low | P3 | Reproduced |

| BUG-002 | Logo Image Not Displayed | Navigation | Medium | P2 | Reproduced |

| BUG-003 | Alphabetical Sorting Order Reversed | Product Catalogue | Medium | P2 | Reproduced |

| BUG-004 | Price Range Filter Not Working | Product Catalogue | High | P1 | Reproduced |

| BUG-005 | Product Action Buttons Overlap and Compare Button Missing | Product Details | Medium | P2 | Reproduced |

| BUG-006 | Product Quantity Controls Not Working | Product Details | High | P1 | Reproduced |

| BUG-007 | Homepage Displays Contact Page | Navigation | High | P1 | Reproduced |

| BUG-008 | Incorrect Error During First Favorite Action | Favorites | Medium | P2 | Reproduced |

| BUG-009 | Valid First Name Rejected During Registration | Registration | High | P1 | Reproduced |

| BUG-010 | Incorrect User Dropdown Information and Contact Label | User Navigation | Medium | P2 | Reproduced |
| BUG-011 | API Accepts Malformed Email During Customer Registration | Customer Registration API | High | P1 | Reproduced |
| BUG-012 | Postcode Lookup Returns 404 Instead of Documented 422 | Postcode Lookup API | Medium | P2 | Reproduced (Automated API Test) |



\---



## 3. Detailed Defect Reports



### BUG-001: Incorrect Contact Navigation Label



**Module:** Navigation  

**User Role:** Admin  

**Severity:** Low  

**Priority:** P3  

**Status:** Reproduced (User-confirmed)



**Description:**  

The Contact navigation label in the top navbar is displayed as "Contkt" instead of "Contact".



**Preconditions:**

\- User is logged in with the Admin account.

\- Application homepage is accessible.



**Steps to Reproduce:**

1\. Log in to the application as Admin.

2\. Navigate to the homepage.

3\. Observe the top navigation bar.

4\. Check the Contact navigation label.



**Expected Result:**  

The navigation label should display "Contact" correctly.



**Actual Result:**  

The label is displayed as "Contkt".



**Evidence:** `bugsFound_project18.pdf`, Page 1.



\---



### BUG-002: Logo Image Not Displayed



**Module:** Navigation / Header  

**User Role:** Admin  

**Severity:** Medium  

**Priority:** P2  

**Status:** Reproduced (User-confirmed)



**Description:**  

The logo image in the top navigation area is not displayed correctly.



**Preconditions:**

\- User is logged in with the Admin account.

\- Application page is accessible.



**Steps to Reproduce:**

1\. Log in as Admin.

2\. Open the application homepage.

3\. Observe the logo area in the navigation header.



**Expected Result:**  

The application logo should be displayed correctly.



**Actual Result:**  

The logo image is missing or appears as a broken image placeholder.



**Evidence:** `bugsFound_project18.pdf`, Page 1.



\---



### BUG-003: Alphabetical Sorting Order Reversed



**Module:** Product Catalogue  

**User Role:** Admin  

**Severity:** Medium  

**Priority:** P2  

**Status:** Reproduced (User-confirmed)



**Description:**  

The alphabetical sorting options appear to return products in the opposite order.



**Preconditions:**

\- User is logged in as Admin.

\- Product catalogue contains multiple products.



**Steps to Reproduce:**

1\. Open the product catalogue.

2\. Select the Name (A-Z) sorting option.

3\. Observe the product order.

4\. Select the Name (Z-A) sorting option.

5\. Compare the displayed product order.



**Expected Result:**

\- A-Z should display product names in ascending alphabetical order.

\- Z-A should display product names in descending alphabetical order.



**Actual Result:**  

The observed sorting order appears reversed between the two options.



**Evidence:** `bugsFound_project18.pdf`, Page 2.



\---



### BUG-004: Price Range Filter Not Working



**Module:** Product Catalogue  

**User Role:** Admin  

**Severity:** High  

**Priority:** P1  

**Status:** Reproduced (User-confirmed)



**Description:**  

The price range filter does not appear to filter products according to the selected price range.



**Preconditions:**

\- User is logged in as Admin.

\- Product catalogue contains products with different prices.



**Steps to Reproduce:**

1\. Open the homepage or product catalogue.

2\. Locate the Price Range filter.

3\. Adjust the minimum or maximum price.

4\. Observe the displayed products.



**Expected Result:**  

Only products within the selected price range should be displayed.



**Actual Result:**  

The price range selection does not appear to update the product listing as expected.



**Evidence:** `bugsFound_project18.pdf`, Page 3.



\---



### BUG-005: Product Action Buttons Overlap and Compare Button Missing



**Module:** Product Details  

**User Role:** Admin  

**Severity:** Medium  

**Priority:** P2  

**Status:** Reproduced (User-confirmed)



**Description:**  

The Add to Favorites button overlaps the Add to Cart button. Additionally, the Compare button observed on the reference application is missing.



**Preconditions:**

\- User is logged in as Admin.

\- A product details page is accessible.



**Steps to Reproduce:**

1\. Open a product details page.

2\. Locate the product action buttons.

3\. Observe the positions of Add to Cart and Add to Favorites.

4\. Compare the available action buttons with the reference application.



**Expected Result:**

\- Product action buttons should be properly aligned without overlapping.

\- The Compare button should be available if it is part of the intended application functionality.



**Actual Result:**

\- Add to Favorites overlaps Add to Cart.

\- The Compare button is not visible.



**Evidence:** `bugsFound_project18.pdf`, Page 3.



\---



### BUG-006: Product Quantity Controls Not Working



**Module:** Product Details  

**User Role:** Admin  

**Severity:** High  

**Priority:** P1  

**Status:** Reproduced (User-confirmed)



**Description:**  

The plus (+) and minus (-) quantity controls on the product details page do not appear to work.



**Preconditions:**

\- User is logged in as Admin.

\- A product details page is open.



**Steps to Reproduce:**

1\. Open a product details page.

2\. Locate the quantity selector.

3\. Click the plus (+) button.

4\. Observe the quantity value.

5\. Click the minus (-) button.

6\. Observe the quantity value again.



**Expected Result:**  

The plus button should increase the quantity, and the minus button should decrease it without allowing an invalid quantity.



**Actual Result:**  

The quantity controls do not respond as expected.



**Evidence:** `bugsFound_project18.pdf`, Page 4.



\---



### BUG-007: Homepage Displays Contact Page



**Module:** Navigation / Homepage  

**User Role:** Admin  

**Severity:** High  

**Priority:** P1  

**Status:** Reproduced (User-confirmed)



**Description:**  

When navigating to the homepage, the Contact page content is displayed instead of the expected homepage content.



**Preconditions:**

\- User is logged in as Admin.

\- Application is accessible.



**Steps to Reproduce:**

1\. Log in to the application.

2\. Click the Home navigation option.

3\. Observe the displayed page content.



**Expected Result:**  

The Home navigation option should display the application homepage.



**Actual Result:**  

The Contact page content is displayed.



**Evidence:** `bugsFound_project18.pdf`, Page 4.



\---



### BUG-008: Incorrect Error During First Favorite Action



**Module:** Favorites  

**User Role:** Admin  

**Severity:** Medium  

**Priority:** P2  

**Status:** Reproduced (User-confirmed)



**Description:**  

When adding a product to favorites for the first time, an unexpected error notification appears. On clicking the favorite action again, the application indicates that the product is already in the favorites list.



**Preconditions:**

\- User is logged in as Admin.

\- The selected product is not already in the favorites list.



**Steps to Reproduce:**

1\. Open a product details page.

2\. Click Add to Favorites for the first time.

3\. Observe the notification.

4\. Click Add to Favorites again.

5\. Observe the second notification.



**Expected Result:**  

The product should be added to favorites successfully on the first attempt, with an appropriate success notification.



**Actual Result:**  

\- First attempt displays an unexpected error message.

\- Second attempt indicates that the product is already in the favorites list.



**Evidence:** `bugsFound_project18.pdf`, Page 5.



\---



### BUG-009: Valid First Name Rejected During Registration



**Module:** Customer Registration  

**User Role:** New Customer  

**Severity:** High  

**Priority:** P1  

**Status:** Reproduced (User-confirmed)



**Description:**  

The registration form displays an "Invalid character" validation message for the First Name field despite the entered name appearing valid.



**Preconditions:**

\- Registration page is accessible.

\- User is not logged in.



**Steps to Reproduce:**

1\. Open the Customer Registration page.

2\. Enter "Sumaiya Jannat" in the First Name field.

3\. Enter a valid-looking last name.

4\. Complete the remaining required fields.

5\. Click Register.

6\. Observe the First Name validation message.



**Expected Result:**  

The form should accept valid alphabetic first names, including names containing spaces if supported by the application's validation rules.



**Actual Result:**  

The First Name field displays "Invalid character" for the entered value.



**Evidence:** `bugsFound_project18.pdf`, Page 6.



\---



### BUG-010: Incorrect User Dropdown Information and Contact Label



**Module:** User Navigation / Header  

**User Role:** Customer  

**Severity:** Medium  

**Priority:** P2  

**Status:** Reproduced (User-confirmed)



**Description:**  

The user dropdown displays "User Data not found" instead of the logged-in user's name. The Contact navigation label also contains an incorrect spelling.



**Preconditions:**

\- User is logged in with a customer account.

\- Application navigation bar is visible.



**Steps to Reproduce:**

1\. Log in with a customer account.

2\. Navigate to a page where the top navigation bar is visible.

3\. Observe the user dropdown label.

4\. Open the dropdown.

5\. Observe the displayed account menu.



**Expected Result:**

\- The logged-in user's name should appear in the dropdown label.

\- The Contact navigation label should be spelled correctly.



**Actual Result:**

\- The dropdown label displays "User Data not found".

\- The Contact navigation label is displayed incorrectly.



**Evidence:** `bugsFound_project18.pdf`, Page 7.



\---




### BUG-011: API Accepts Malformed Email During Customer Registration

**Module:** Customer Registration API

**User Role:** Guest / Unauthenticated Customer

**Severity:** High

**Priority:** P1

**Status:** Reproduced (Automated API Test)

**Related Test Case:** TC-027

**Requirement:** API-01

**Endpoint:** `POST /users/register`

**Description:**

The customer registration API accepts a malformed email address and successfully creates an account instead of rejecting the invalid input.

**Preconditions:**

- API endpoint is accessible.
- A unique email value is used for each test execution.

**Steps to Reproduce:**

1. Send a POST request to `/users/register`.
2. Provide valid first name, last name, and password.
3. Use a malformed email value, such as `invalid-<unique-value>`.
4. Submit the request.
5. Observe the HTTP response status.

**Expected Result:**

The API should reject the malformed email address and return HTTP 422 Unprocessable Entity.

**Actual Result:**

The API accepts the malformed email address and returns HTTP 201 Created.

**Evidence:**

- Automated test: `tests/api/auth.spec.js`, TC-027.
- Test execution result: Expected 422, received 201.
- Playwright error context: `test-results/api-auth-TC-027-Reject-registration-with-malformed-email-api/error-context.md`

**Verification Notes:**

The behavior was reproduced using unique malformed email values across multiple test executions. The automated test correctly fails when the API returns HTTP 201 instead of the expected validation response.

### BUG-012: Postcode Lookup Returns 404 Instead of Documented 422

**Module:** Postcode Lookup API

**Severity:** Medium (Provisional)

**Priority:** P2 (Provisional)

**Status:** Reproduced (Automated API Test)

**Related Test Cases:** TC-140, TC-141, TC-142, TC-143, TC-144

**Endpoint:** `GET /postcode-lookup`

**Description:**

Four invalid-input requests return HTTP 404, whereas the published OpenAPI specification documents HTTP 422 for validation errors.

**Expected Result:**

Invalid or missing required query parameters should return HTTP 422 Unprocessable Entity.

**Actual Result:**

TC-140 through TC-143 receive HTTP 404 with `{"message":"Resource not found"}`. The valid positive-control request TC-144 returns HTTP 200.

**Evidence:**

- Automated tests: `tests/api/catalog-and-lookup.spec.js`.
- Invalid-input tests: TC-140 through TC-143.
- Positive-control test: TC-144.

**Verification Notes:**

The endpoint is reachable for valid input. The discrepancy concerns invalid or missing query parameters. No fix or retest has been verified.

## 4. Severity and Priority Definitions



### Severity



| Severity | Definition |

|---|---|

| Critical | Application or essential functionality is completely unavailable |

| High | Important functionality is broken or significantly affected |

| Medium | Functionality is affected, but a workaround may exist |

| Low | Minor visual, textual, or usability issue |



### Priority



| Priority | Definition |

|---|---|

| P1 | Should be addressed with high urgency |

| P2 | Should be addressed in the normal defect-fixing cycle |

| P3 | Can be addressed when lower-priority work permits |



## 5. Evidence and Verification Notes



\- All ten initial findings are documented from the uploaded `bugsFound_project18.pdf`.

\- The corresponding PDF page is referenced for each finding.

\- Severity and priority values are preliminary QA assessments.

\- The defects have not yet been independently retested.

\- Actual reproduction steps and results should be confirmed before final defect submission.

\- Additional screenshots, browser information, and test data should be attached where available.

\- Findings should be updated to Pass, Reproduced, Not Reproducible, or Blocked after retesting.



## 6. Final Summary



A total of twelve findings have been documented: ten initial exploratory UI defects and two API findings identified through automated testing. The findings cover navigation, product catalogue, product details, favorites, customer registration, and postcode lookup.



Further retesting is required to confirm reproducibility and finalize defect severity and priority.





