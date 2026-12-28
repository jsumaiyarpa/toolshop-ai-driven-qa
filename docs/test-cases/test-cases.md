# Toolshop Test Scenarios and Test Cases



## 1\. Introduction



This document contains test scenarios and test cases for validating the Toolshop web application. Test cases cover Guest, Customer, New Customer, and Admin roles, including positive and negative workflows.



## 2\. Test Case Format



| Field | Description |

|---|---|

| Test Case ID | Unique test case identifier |

| Module | Application module |

| User Role | Role executing the test |

| Test Scenario | Feature or behavior being tested |

| Preconditions | Required setup |

| Test Steps | Actions to perform |

| Test Data | Input values |

| Expected Result | Expected application behavior |

| Priority | P1, P2, or P3 |

| Status | Not Executed, Pass, Fail, or Blocked |



## 3\. Guest User Test Cases



| Test Case ID | Module | Test Scenario | Preconditions | Test Steps | Expected Result | Priority | Status |

|---|---|---|---|---|---|---|---|

| TC-G-001 | Home | Open homepage | Application is accessible | Navigate to homepage | Homepage loads successfully | P1 | Not Executed |

| TC-G-002 | Catalogue | View product catalogue | Guest is on homepage | Open product catalogue | Products are displayed | P1 | Not Executed |

| TC-G-003 | Search | Search for a product | Guest is on catalogue page | Enter a valid product keyword | Relevant products are displayed | P1 | Not Executed |

| TC-G-004 | Sorting | Sort products by price | Catalogue contains products | Select price sorting option | Products are sorted according to the selected option | P2 | Not Executed |

| TC-G-005 | Product Details | Open product details | Catalogue contains products | Select a product | Correct product details are displayed | P1 | Not Executed |

| TC-G-006 | Cart | Add product to cart | Guest is viewing a product | Click Add to Cart | Product is added to cart | P1 | Not Executed |

| TC-G-007 | Cart | Remove product from cart | Cart contains a product | Remove the product | Product is removed from cart | P1 | Not Executed |

| TC-G-008 | Checkout | Continue as guest | Guest has items in cart | Proceed to checkout | Guest checkout workflow is available | P1 | Not Executed |



## 4\. Customer Test Cases



| Test Case ID | Module | Test Scenario | Preconditions | Test Steps | Expected Result | Priority | Status |

|---|---|---|---|---|---|---|---|

| TC-C-001 | Login | Login with valid credentials | Customer account exists | Enter valid credentials and submit | Customer logs in successfully | P1 | Not Executed |

| TC-C-002 | Login | Login with invalid credentials | Customer is logged out | Enter incorrect credentials and submit | Appropriate error message is displayed | P1 | Not Executed |

| TC-C-003 | Catalogue | Browse products | Customer is logged in | Open catalogue | Product catalogue is displayed | P1 | Not Executed |

| TC-C-004 | Favorites | Add product to favorites | Customer is logged in | Select a product and add to favorites | Product is added to favorites | P2 | Not Executed |

| TC-C-005 | Favorites | Remove product from favorites | Favorite product exists | Remove the favorite product | Product is removed from favorites | P2 | Not Executed |

| TC-C-006 | Cart | Update cart quantity | Cart contains a product | Change product quantity | Cart quantity and total are updated correctly | P1 | Not Executed |

| TC-C-007 | Cart | Remove cart item | Cart contains a product | Remove the item | Item is removed from cart | P1 | Not Executed |

| TC-C-008 | Profile | View customer profile | Customer is logged in | Open profile page | Customer information is displayed | P2 | Not Executed |

| TC-C-009 | Logout | Logout from account | Customer is logged in | Click logout | Customer session ends | P1 | Not Executed |



## 5\. New Customer Test Cases



| Test Case ID | Module | Test Scenario | Preconditions | Test Steps | Expected Result | Priority | Status |

|---|---|---|---|---|---|---|---|

| TC-NC-001 | Registration | Register with valid information | Registration page is accessible | Enter valid registration details and submit | Account is created successfully | P1 | Not Executed |

| TC-NC-002 | Registration | Submit empty required fields | Registration page is accessible | Submit without entering required fields | Required field validation is displayed | P1 | Not Executed |

| TC-NC-003 | Registration | Enter invalid email | Registration page is accessible | Enter an invalid email format and submit | Email validation is displayed | P1 | Not Executed |

| TC-NC-004 | Registration | Register using an existing email | An account already uses the email | Submit registration with that email | Duplicate registration is rejected appropriately | P2 | Not Executed |

| TC-NC-005 | Login | Login after registration | Account has been created | Enter registered credentials | Customer logs in successfully, subject to any required verification | P1 | Not Executed |



## 6\. Admin Test Cases



| Test Case ID | Module | Test Scenario | Preconditions | Test Steps | Expected Result | Priority | Status |

|---|---|---|---|---|---|---|---|

| TC-A-001 | Admin Login | Login with valid admin credentials | Admin account exists | Enter valid admin credentials | Admin accesses the authorized area | P1 | Not Executed |

| TC-A-002 | Admin Login | Login with invalid credentials | Admin is logged out | Enter incorrect credentials | Access is denied and an error is displayed | P1 | Not Executed |

| TC-A-003 | Product Management | View product management area | Admin is logged in | Open product management | Product management interface is displayed | P1 | Not Executed |

| TC-A-004 | Product Management | Create a product | Admin has product creation access | Enter product information and submit | Product is created successfully | P1 | Not Executed |

| TC-A-005 | Product Management | Edit a product | An editable product exists | Modify product information and save | Updated information is displayed | P1 | Not Executed |

| TC-A-006 | Product Management | Delete a product | A deletable product exists | Select delete and confirm | Product is removed appropriately | P2 | Not Executed |

| TC-A-007 | Order Management | View orders | Admin is logged in | Open order management | Available order information is displayed | P2 | Not Executed |

| TC-A-008 | User Management | View users | Admin is logged in | Open user management | Available user information is displayed | P2 | Not Executed |



## 7\. API Test Scenarios



| Test Case ID | API Module | Test Scenario | Expected Result | Priority | Status |

|---|---|---|---|---|---|

| TC-API-001 | Products | Retrieve product list using GET | Successful response with product data | P1 | Not Executed |

| TC-API-002 | Products | Retrieve a product using a valid ID | Correct product information is returned | P1 | Not Executed |

| TC-API-003 | Products | Retrieve a product using an invalid ID | Appropriate error response is returned | P2 | Not Executed |

| TC-API-004 | Categories | Retrieve category list | Category data is returned | P1 | Not Executed |

| TC-API-005 | Brands | Retrieve brand list | Brand data is returned | P2 | Not Executed |

| TC-API-006 | Authentication | Login with valid credentials | Successful authentication response | P1 | Not Executed |

| TC-API-007 | Authentication | Login with invalid credentials | Authentication failure response | P1 | Not Executed |

| TC-API-008 | Cart | Create a cart | Cart is created according to API specification | P1 | Not Executed |

| TC-API-009 | Favorites | Retrieve favorites | Appropriate favorites response is returned | P2 | Not Executed |

| TC-API-010 | Invoices | Retrieve invoice information | Appropriate invoice response is returned | P2 | Not Executed |



## 8\. Execution Notes



\- All test cases initially have the status Not Executed.

\- Update the status only after actually executing each test case.

\- Record actual results and evidence separately.

\- Report unexpected behavior as a defect with reproduction steps.

\- Validate API methods and expected response codes against the OpenAPI specification before execution.

\- Some scenarios may require valid test data or role-specific permissions.



## 9\. Test Status Definitions



| Status | Meaning |

|---|---|

| Not Executed | Test has not been performed |

| Pass | Actual result matches expected result |

| Fail | Actual result differs from expected result |

| Blocked | Test cannot proceed due to an external dependency or environment issue |

