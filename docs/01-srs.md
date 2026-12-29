# Software Requirements Specification (SRS)

## Toolshop E-Commerce Application

### Document Information

| Item | Details |
|---|---|
| Document Title | Software Requirements Specification |
| Application Name | Toolshop |
| Document Version | 1.1 |
| Prepared By | QA Engineering Team |
| Application URL | https://practicesoftwaretesting.com/ |
| API Base URL | https://api.practicesoftwaretesting.com |
| API Specification | OpenAPI 5.0.0 |
| Status | Revised Draft |

---

## 1. Introduction

### 1.1 Purpose

This Software Requirements Specification (SRS) document defines the functional, API, and non-functional requirements of the Toolshop e-commerce application.

The document will serve as the foundation for test planning, test case design, test automation, and requirements traceability.

### 1.2 Product Overview

Toolshop is a web-based e-commerce application that allows customers to browse products, search and filter the product catalogue, manage shopping carts and favourites, and complete purchases.

The application also provides administrative functionality for managing products, orders, and users.

A REST API supports customer operations, product management, shopping cart activities, favourites, invoices, and payment-related operations.

### 1.3 Intended Audience

This document is intended for:

- QA Engineers and Test Analysts
- Software Developers
- Business Analysts
- Project Reviewers
- Test Automation Engineers
- Academic Evaluators

### 1.4 Definitions and Abbreviations

| Term | Definition |
|---|---|
| SRS | Software Requirements Specification |
| UI | User Interface |
| API | Application Programming Interface |
| REST | Representational State Transfer |
| NFR | Non-Functional Requirement |
| FR | Functional Requirement |
| AC | Acceptance Criteria |
| P1 | High Priority |
| P2 | Medium Priority |
| P3 | Low Priority |
| OpenAPI | API description specification |
| Guest | Unauthenticated application visitor |
| Customer | Registered application user |
| Admin | Administrative application user |

---

## 2. Scope

### 2.1 In Scope

The following application areas are included:

1. Home Page and Navigation
2. Product Catalogue and Search
3. Product Details
4. Shopping Cart
5. Customer Registration and Authentication
6. Customer Profile Management
7. Favourites Management
8. Guest Checkout
9. Customer Checkout
10. Admin Authentication
11. Admin Product Management
12. Admin Order Management
13. Admin User Management
14. REST API Operations

### 2.2 Out of Scope

The following areas are excluded from the initial QA scope unless additional requirements or evidence establish otherwise:

- Third-party payment gateway infrastructure.
- Internal database implementation and server infrastructure.
- External logistics and delivery provider systems.
- Production deployment and infrastructure administration.

### 2.3 Application URLs

| Component | URL |
|---|---|
| Web Application | https://practicesoftwaretesting.com/ |
| REST API | https://api.practicesoftwaretesting.com |
| API Documentation | https://api.practicesoftwaretesting.com/api/documentation |

---

## 3. User Roles

| Role ID | User Role | Description |
|---|---|---|
| ROLE-01 | Guest | Can access public pages, browse products, and use guest shopping activities. |
| ROLE-02 | Registered Customer | Can authenticate and access customer-related functionality. |
| ROLE-03 | New Customer | Can register and subsequently use customer functionality. |
| ROLE-04 | Administrator | Can access administrative functionality for managing application resources. |

**Note:** Role-specific permissions and restrictions will be further verified against the application and API evidence.

---

## 4. Functional Requirements

Functional requirements describe the operations and behaviors that the Toolshop application must provide to its users.

### 4.1 Home Page and Navigation

#### FR-01: Display Home Page

- **Priority:** P1
- **Description:** The system shall display the public home page when a visitor accesses the application.
- **Acceptance Criteria:**
  1. When a visitor opens the application URL, the home page shall load.
  2. The home page shall display the application header, navigation, search area, and product listing.
  3. The visitor shall be able to interact with the available home page elements.

#### FR-02: Display Application Navigation

- **Priority:** P1
- **Description:** The system shall provide navigation options to access available application sections.
- **Acceptance Criteria:**
  1. The application shall display its available navigation options.
  2. Selecting a navigation option shall navigate to its corresponding section or page.
  3. The resulting page or route shall be checked against the selected navigation option.

#### FR-03: Search Products from Home Page

- **Priority:** P1
- **Description:** The system shall allow visitors to search for products using the home page search field.
- **Acceptance Criteria:**
  1. The visitor shall be able to enter a search term.
  2. The visitor shall be able to submit the search.
  3. The system shall display the resulting product search page or results.
  4. Empty-search behavior and unmatched-search behavior shall be verified.

### 4.2 Product Catalogue

#### FR-04: Display Product Catalogue

- **Priority:** P1
- **Description:** The system shall display available products in the product catalogue.
- **Acceptance Criteria:**
  1. The catalogue shall display product cards.
  2. Each visible product card shall display its available product image, name, and price.
  3. Selecting a product shall open its corresponding product details.

#### FR-05: Search Products in Catalogue

- **Priority:** P1
- **Description:** The system shall allow visitors to search for products from the catalogue.
- **Acceptance Criteria:**
  1. The visitor shall be able to enter a search term.
  2. The visitor shall be able to submit the search request.
  3. The displayed results shall correspond to the submitted search where matching products exist.
  4. No-match behavior shall be verified.

#### FR-06: Filter Products

- **Priority:** P2
- **Description:** The system shall provide the product filtering controls available in the catalogue.
- **Acceptance Criteria:**
  1. The visitor shall be able to interact with the available filter controls.
  2. Applying a filter shall update the displayed product results.
  3. The resulting products shall be checked against the selected filter.
  4. Available filter types and boundary behavior shall be verified.

#### FR-07: Sort Products

- **Priority:** P2
- **Description:** The system shall allow visitors to sort catalogue products using the available sorting options.
- **Acceptance Criteria:**
  1. The visitor shall be able to select an available sorting option.
  2. The catalogue shall update its product ordering after the selection.
  3. The displayed order shall be checked against the selected sorting option.
  4. The available sorting options shall be documented from the application.

#### FR-08: Add Product to Cart from Catalogue

- **Priority:** P1
- **Description:** The system shall provide an option to add a product to the shopping cart from the catalogue where the action is available.
- **Acceptance Criteria:**
  1. The visitor shall be able to activate the add-to-cart action where available.
  2. The system shall provide an appropriate success or error response after the action.
  3. After a successful operation, the selected product shall appear in the shopping cart.
  4. The cart shall reflect the correct product quantity after the operation.
  5. Guest and authenticated customer cart behavior shall follow the application's supported access rules.
  6. Any authentication requirement or restriction shall be enforced according to the application behavior.

#### FR-09: Add Product to Favourites

- **Priority:** P2
- **Description:** The system shall provide an option to add a product to favourites where the action is available.
- **Acceptance Criteria:**
  1. The user shall be able to activate the favourite action.
  2. The system response shall be observed after activation.
  3. The favourites list shall be checked for the selected product.
  4. Authentication requirements and guest behavior shall be verified.

### 4.3 Product Details

#### FR-10: Display Product Details

- **Priority:** P1
- **Description:** The system shall display detailed information for a selected product.
- **Acceptance Criteria:**
  1. Selecting a product from the catalogue shall open its details page.
  2. The details page shall display the available product image, name, price, description, category, and brand information.
  3. The page shall provide the available quantity control and product actions.
  4. The displayed product information shall correspond to the selected product.

### 4.4 Shopping Cart

#### FR-11: View Shopping Cart

- **Priority:** P1
- **Description:** The system shall allow users to view the contents of their shopping cart.
- **Acceptance Criteria:**
  1. The user shall be able to access the shopping cart.
  2. The cart shall display available product information, quantities, and prices.
  3. The cart shall display the applicable subtotal, discount, and total where available.
  4. An empty cart shall be handled appropriately.

#### FR-12: Update Product Quantity in Cart

- **Priority:** P1
- **Description:** The system shall allow users to update the quantity of a product in the shopping cart.
- **Acceptance Criteria:**
  1. The user shall be able to change the quantity of a cart item where the action is available.
  2. The updated quantity shall be reflected in the cart after a successful operation.
  3. Applicable cart totals shall be recalculated after a successful quantity update.
  4. Zero, negative, non-numeric, and boundary quantities shall be tested where supported by the interface and API contract.
  5. Invalid quantity updates shall not be treated as successful operations.
  6. The accepted quantity range shall be documented from observed application behavior or the API contract.

#### FR-13: Remove Product from Cart

- **Priority:** P1
- **Description:** The system shall allow users to remove products from the shopping cart.
- **Acceptance Criteria:**
  1. The user shall be able to activate the remove action for a cart item.
  2. The selected item shall no longer appear in the cart after successful removal.
  3. Applicable cart totals shall be recalculated after successful item removal.
  4. Removing an item from an empty or updated cart shall be tested where applicable.

#### FR-14: Continue Shopping

- **Priority:** P2
- **Description:** The system shall provide a way for users to return to product browsing from the cart.
- **Acceptance Criteria:**
  1. The cart shall display the available continue-shopping action.
  2. Activating the action shall navigate the user to the relevant shopping page.
  3. Existing cart contents shall be checked after returning to the catalogue.

#### FR-15: Proceed to Checkout

- **Priority:** P1
- **Description:** The system shall allow users to proceed from the shopping cart to checkout.
- **Acceptance Criteria:**
  1. The user shall be able to activate the checkout action.
  2. The system shall navigate to the checkout process when the action is permitted.
  3. The checkout process shall reflect the cart contents.
  4. Empty-cart checkout behavior shall be verified.

### 4.5 Customer Registration and Authentication

#### FR-16: Display Customer Registration Form

- **Priority:** P1
- **Description:** The system shall provide a registration interface for new customers.
- **Acceptance Criteria:**
  1. A visitor shall be able to access the registration interface.
  2. The form shall display the available registration fields.
  3. Required API fields shall be identified separately from the fields displayed in the registration interface.
  4. The registration form shall provide a submission action.

#### FR-17: Register New Customer

- **Priority:** P1
- **Description:** The system shall allow a visitor to submit customer registration information.
- **Acceptance Criteria:**
  1. A visitor shall be able to submit valid registration information.
  2. Successful registration shall produce the appropriate success response.
  3. The registered customer information shall be handled according to the API contract.
  4. Duplicate email and invalid registration data shall be tested.

#### FR-18: Validate Registration Information

- **Priority:** P1
- **Description:** The system shall validate customer registration data.
- **Acceptance Criteria:**
  1. Required registration fields shall be validated.
  2. Email format shall be validated.
  3. Password requirements shall be checked.
  4. Invalid data shall produce an appropriate validation response.
  5. Boundary values for fields with documented length restrictions shall be tested.

#### FR-19: Display Customer Login Form

- **Priority:** P1
- **Description:** The system shall provide a login interface for customers.
- **Acceptance Criteria:**
  1. A visitor shall be able to access the login interface.
  2. The interface shall provide email and password fields.
  3. The visitor shall be able to submit login information.
  4. The interface shall provide the available password recovery option where displayed.

#### FR-20: Authenticate Customer

- **Priority:** P1
- **Description:** The system shall authenticate customers using their login credentials.
- **Acceptance Criteria:**
  1. A customer shall be able to submit an email and password.
  2. Valid credentials shall produce the appropriate successful authentication response.
  3. Invalid credentials shall not produce a successful authentication response.
  4. Authentication responses shall be checked against the documented API contract.

#### FR-21: Handle Customer Logout

- **Priority:** P1
- **Description:** The system shall provide a logout operation for authenticated customers.
- **Acceptance Criteria:**
  1. An authenticated customer shall be able to activate logout.
  2. The system shall process the logout operation.
  3. Subsequent access to protected customer information shall be tested.
  4. The behavior of the user interface after logout shall be verified.

#### FR-22: Handle Forgotten Password

- **Priority:** P2
- **Description:** The system shall provide a password recovery operation where available.
- **Acceptance Criteria:**
  1. The visitor shall be able to access the password recovery interface where displayed.
  2. The visitor shall be able to submit the required recovery information.
  3. The system response shall be recorded.
  4. Successful recovery and invalid-input behavior shall be verified.

### 4.6 Customer Profile Management

#### FR-23: Access Customer Profile

- **Priority:** P1
- **Description:** The system shall allow authenticated customers to access their profile.
- **Acceptance Criteria:**
  1. An authenticated customer shall be able to access the profile page.
  2. The page shall display the available customer information.
  3. The displayed information shall be checked against the authenticated customer's account.
  4. Unauthorized profile access shall be tested.

#### FR-24: Update Customer Profile

- **Priority:** P2
- **Description:** The system shall provide an operation to update customer profile information.
- **Acceptance Criteria:**
  1. The customer shall be able to modify the available editable profile fields.
  2. The customer shall be able to submit the changes.
  3. The system response shall indicate whether the update was successful.
  4. The updated profile information shall be checked after submission.

#### FR-25: Validate Profile Information

- **Priority:** P2
- **Description:** The system shall validate customer profile information before accepting updates.
- **Acceptance Criteria:**
  1. Invalid field formats shall be tested.
  2. Documented field length restrictions shall be tested where applicable.
  3. Valid profile information shall be submitted successfully where permitted.
  4. Validation responses shall be recorded.

### 4.7 Favourites Management

#### FR-26: View Favourite Products

- **Priority:** P2
- **Description:** The system shall allow customers to view their favourite products.
- **Acceptance Criteria:**
  1. An authenticated customer shall be able to access the favourites section.
  2. The system shall display the available favourite products.
  3. An empty favourites list shall be handled appropriately.
  4. The displayed products shall correspond to the customer's saved favourites.

#### FR-27: Remove Favourite Product

- **Priority:** P2
- **Description:** The system shall allow customers to remove products from their favourites.
- **Acceptance Criteria:**
  1. The customer shall be able to select a favourite product for removal.
  2. The system shall process the removal action.
  3. The removed product shall no longer appear in the favourites list after successful removal.
  4. The updated favourites list shall be verified.

### 4.8 Checkout and Order Processing

#### FR-28: Display Checkout Process

- **Priority:** P1
- **Description:** The system shall provide a checkout process for eligible shopping cart contents.
- **Acceptance Criteria:**
  1. The user shall be able to enter the checkout process from the permitted shopping flow.
  2. The checkout interface shall display the available checkout stages.
  3. The user shall be able to navigate through the available stages.
  4. The billing, payment, and completion stages shall be checked against the observed application.

#### FR-29: Submit Billing Information

- **Priority:** P1
- **Description:** The system shall allow users to submit billing information during checkout.
- **Acceptance Criteria:**
  1. The checkout process shall provide the available billing fields.
  2. The user shall be able to submit billing information.
  3. Required billing fields shall be validated.
  4. Invalid and incomplete billing information shall be tested.
  5. Required billing fields shall be validated against the documented invoice request schema where applicable.

#### FR-30: Select Payment Method

- **Priority:** P1
- **Description:** The system shall allow users to select an available payment method during checkout.
- **Acceptance Criteria:**
  1. The checkout process shall display the available payment methods.
  2. The user shall be able to select a payment method.
  3. The selected method shall determine the applicable payment details structure.
  4. The available methods shall be compared with the API specification.
  5. The selected payment method shall be checked against the documented payment method values.

#### FR-31: Submit Payment Information

- **Priority:** P1
- **Description:** The system shall process the payment information submitted during checkout.
- **Acceptance Criteria:**
  1. The user shall be able to submit the payment information required for the selected method.
  2. The system shall return or display the appropriate payment response.
  3. Invalid payment data shall be tested.
  4. Sensitive payment information shall not be exposed in test logs or screenshots.

#### FR-32: Complete Guest Checkout

- **Priority:** P1
- **Description:** The system shall support guest invoice creation through the documented guest checkout operation.
- **Acceptance Criteria:**
  1. A guest shall be able to submit the required guest information and invoice data where permitted.
  2. The guest invoice request schema shall support `guest_email`, `guest_first_name`, and `guest_last_name`, along with the required invoice fields.
  3. Successful invoice creation shall return the appropriate invoice response.
  4. Missing and invalid guest information shall be tested.

#### FR-33: Display Checkout Completion

- **Priority:** P1
- **Description:** The system shall display the checkout completion stage after a successful checkout operation.
- **Acceptance Criteria:**
  1. The completion stage shall be displayed after successful checkout.
  2. The transaction information displayed by the application shall be checked against the corresponding invoice data returned by the API where applicable.
  3. Failed checkout attempts shall not be treated as successful completion.
  4. The completion behavior shall be verified against actual application evidence.

### 4.9 Administrative Functions

#### FR-34: Admin Authentication

- **Priority:** P1
- **Description:** The system shall provide an authentication interface for administrators.
- **Acceptance Criteria:**
  1. An administrator shall be able to access the admin login interface.
  2. The interface shall provide the available authentication fields.
  3. Valid administrator credentials shall permit access to the administrative area.
  4. Invalid credentials shall not grant administrative access.

#### FR-35: Access Admin Dashboard

- **Priority:** P1
- **Description:** The system shall provide an administrative dashboard to authenticated administrators.
- **Acceptance Criteria:**
  1. An authenticated administrator shall be able to access the dashboard.
  2. The dashboard shall display its available administrative sections.
  3. Navigation to available management sections shall be tested.
  4. Unauthorized access shall be tested.

#### FR-36: Manage Products as Administrator

- **Priority:** P1
- **Description:** The system shall provide administrative product management functionality.
- **Acceptance Criteria:**
  1. An administrator shall be able to access the product management section.
  2. The available product records shall be displayed.
  3. Available product management actions shall be tested.
  4. Product information shall be checked after a successful management operation.

#### FR-37: Manage Orders as Administrator

- **Priority:** P1
- **Description:** The system shall provide an administrative order management section.
- **Acceptance Criteria:**
  1. An administrator shall be able to access the order management section.
  2. Available order records shall be displayed.
  3. Available filtering and order management actions shall be verified.
  4. The resulting order information shall be checked after a permitted operation.

#### FR-38: Manage Users as Administrator

- **Priority:** P1
- **Description:** The system shall provide an administrative user management section.
- **Acceptance Criteria:**
  1. An administrator shall be able to access the user management section.
  2. Available user records shall be displayed.
  3. Available user management actions shall be verified.
  4. Unauthorized users shall not be able to access administrative user management functionality.

#### FR-39: Admin Shopping and Checkout Activities

- **Priority:** P2
- **Description:** The system shall support the shopping and checkout activities available to an administrator account.
- **Acceptance Criteria:**
  1. The administrator shall be able to access the relevant shopping pages where permitted.
  2. Available cart and checkout actions shall be tested.
  3. Billing and completion behavior shall be observed.
  4. Administrator behavior shall be distinguished from guest and customer behavior.

### 4.10 Additional Product and Account Operations

#### FR-40: Display Product Availability Information

- **Priority:** P2
- **Description:** The system shall display product availability information where provided by the product data.
- **Acceptance Criteria:**
  1. The product response shall be checked for availability-related information.
  2. The product interface shall be checked for corresponding availability information.
  3. Available and unavailable product states shall be tested where supported.
  4. The displayed state shall be consistent with the available product information.

#### FR-41: Display Product Category and Brand Information

- **Priority:** P2
- **Description:** The system shall display the available category and brand information associated with a product.
- **Acceptance Criteria:**
  1. Product details shall display associated category and brand information where available.
  2. The information shall correspond to the selected product.
  3. Missing or unavailable category and brand information shall be handled appropriately.

#### FR-42: Preserve Customer Shopping Data

- **Priority:** P1
- **Description:** The system shall maintain consistent customer shopping information across supported cart and checkout operations.
- **Acceptance Criteria:**
  1. Cart contents shall be checked after supported cart updates.
  2. Product quantities and calculated totals shall be checked for consistency.
  3. The checkout information shall correspond to the applicable cart data.
  4. Data consistency shall be verified through UI and API testing.

---

## 5. API Requirements

This section defines API requirements based on the Toolshop OpenAPI specification, version 5.0.0.

### API-01: Customer Registration

- **Priority:** P1
- **Endpoint:** `POST /users/register`
- **Description:** The API shall accept customer registration data.
- **Acceptance Criteria:**
  1. The request shall support `first_name`, `last_name`, `email`, and `password`.
  2. These four fields shall be required according to the OpenAPI schema.
  3. A successful registration shall return the documented user response.
  4. Invalid and duplicate registration data shall be tested.

### API-02: Customer Login

- **Priority:** P1
- **Endpoint:** `POST /users/login`
- **Description:** The API shall authenticate customers using email and password.
- **Acceptance Criteria:**
  1. The request shall contain email and password.
  2. Successful authentication shall return the documented token response.
  3. Invalid credentials shall be tested.
  4. The response shall be checked for access token information.

### API-03: Retrieve Authenticated Customer

- **Priority:** P1
- **Endpoint:** `GET /users/me`
- **Description:** The API shall return information about the authenticated customer.
- **Acceptance Criteria:**
  1. An authenticated request shall be tested.
  2. An unauthenticated request shall be tested.
  3. The documented 200 and 401 responses shall be verified.

### API-04: Retrieve Products

- **Priority:** P1
- **Endpoint:** `GET /products`
- **Description:** The API shall provide product catalogue data.
- **Acceptance Criteria:**
  1. The endpoint shall return product data.
  2. The response shall contain the documented pagination information.
  3. The `page` parameter shall be tested.
  4. The returned product structure shall be checked against `ProductResponse`.

### API-05: Filter and Query Products

- **Priority:** P1
- **Endpoints:** `GET /products`, `QUERY /products`
- **Description:** The API shall support documented product filtering and query operations.
- **Acceptance Criteria:**
  1. The documented product filtering parameters shall include `by_brand`, `by_category`, `is_rental`, `between`, `sort`, and `page` where supported by the respective operation.
  2. The GET operation shall be tested using its documented query parameters.
  3. The QUERY operation shall be tested using its documented request body.
  4. The returned products shall be checked against the supplied filters.

### API-06: Search Products

- **Priority:** P1
- **Endpoints:** `GET /products/search`, `QUERY /products/search`
- **Description:** The API shall support product search operations.
- **Acceptance Criteria:**
  1. The GET operation shall accept the required `q` query parameter.
  2. The QUERY operation shall accept the required `q` request-body property.
  3. Search results shall use the documented paginated response structure.
  4. Empty, valid, and unmatched search terms shall be tested.

### API-07: Manage Shopping Cart

- **Priority:** P1
- **Endpoints:** `POST /carts`, `POST /carts/{id}`, `GET /carts/{cartId}`, `PUT /carts/{cartId}/product/quantity`, `DELETE /carts/{cartId}`, `DELETE /carts/{cartId}/product/{productId}`
- **Description:** The API shall support shopping cart creation and item management.
- **Acceptance Criteria:**
  1. A cart shall be created using the documented operation.
  2. The add-item request shall support `product_id` and `quantity`.
  3. Cart retrieval shall return the relevant cart information.
  4. Cart quantity updates shall be tested using the documented request structure.
  5. Invalid cart and product identifiers shall be tested.
  6. Cart creation, item addition, retrieval, quantity update, item removal, and cart deletion shall be verified independently.

### API-08: Manage Favourites

- **Priority:** P2
- **Endpoints:** `GET /favorites`, `POST /favorites`, `GET /favorites/{favoriteId}`, `DELETE /favorites/{favoriteId}`
- **Description:** The API shall support favourite product operations.
- **Acceptance Criteria:**
  1. The API shall return favourite records through the documented retrieval operation.
  2. The creation request shall support the `product_id` property.
  3. The API shall support retrieving a favourite by its identifier.
  4. The API shall support deleting a favourite.
  5. Unauthorized and invalid requests shall be tested.

### API-09: Create Guest Invoice

- **Priority:** P1
- **Endpoint:** `POST /invoices/guest`
- **Description:** The API shall support guest invoice creation.
- **Acceptance Criteria:**
  1. The request shall include the required billing fields: `billing_street`, `billing_city`, `billing_state`, `billing_country`, `billing_postal_code`, `payment_method`, `payment_details`, and `cart_id`.
  2. The guest invoice request schema shall define `guest_email`, `guest_first_name`, and `guest_last_name`.
  3. The payment method shall use a documented supported value.
  4. Successful requests shall return the documented invoice response.
  5. Invalid and incomplete requests shall be tested.

### API-10: Validate Payment Information

- **Priority:** P1
- **Endpoint:** `POST /payment/check`
- **Description:** The API shall accept payment validation requests.
- **Acceptance Criteria:**
  1. The request shall support the documented payment methods.
  2. Supported methods shall include `bank-transfer`, `cash-on-delivery`, `credit-card`, `buy-now-pay-later`, and `gift-card`.
  3. The corresponding payment details structure shall be tested.
  4. Invalid payment requests shall be tested.
  5. The response shall be checked against `PaymentResponse`.

### API-11: Retrieve Product Details

- **Priority:** P1
- **Endpoint:** `GET /products/{productId}`
- **Description:** The API shall return information for a product identified by its product ID.
- **Acceptance Criteria:**
  1. A valid product ID shall return the documented product response.
  2. An invalid or nonexistent product ID shall be tested.
  3. The response structure shall be checked against `ProductResponse`.

### API-12: Manage Product Resources

- **Priority:** P2
- **Endpoints:** `POST /products`, `PUT /products/{productId}`, `PATCH /products/{productId}`, `DELETE /products/{productId}`
- **Description:** The API shall provide documented product creation, update, partial update, and deletion operations.
- **Acceptance Criteria:**
  1. The documented product request and response schemas shall be checked.
  2. Valid and invalid product data shall be tested.
  3. Successful and unsuccessful operation responses shall be verified.
  4. Authorization behavior shall be tested where applicable.

---

### API-13: Postcode Lookup

- **Priority:** P2
- **Endpoint:** `GET /postcode-lookup`
- **Description:** The API shall retrieve address details using country and postcode information.
- **Acceptance Criteria:**
  1. The request shall support the required `country` and `postcode` query parameters.
  2. The optional `house_number` query parameter shall be supported.
  3. Valid lookup requests shall return the documented address response.
  4. Missing or invalid parameters shall be tested against documented error responses.
  5. The response fields shall be checked against the documented postcode lookup schema.
## 6. Non-Functional Requirements

**Note:** The numerical performance and reliability thresholds below are proposed QA acceptance targets, not verified existing application guarantees. They must be reviewed and marked `[verify]` until approved or measured.

### 6.1 Performance

#### NFR-01: Page Load Performance

- **Priority:** P2
- **Requirement:** Public application pages should reach the agreed page-load target under the defined test environment.
- **Acceptance Criteria:**
  1. Measure page load performance using browser performance tools.
  2. Proposed target: At least 9 out of 10 consecutive page-load measurements for each selected main public page shall complete within 3 seconds under the defined test environment.
  3. Record the test environment, network conditions, and measured results.
  4. Mark the target `[verify]` until approved.

#### NFR-02: API Response Time

- **Priority:** P2
- **Requirement:** API endpoints should respond within the agreed response-time target under normal test conditions.
- **Acceptance Criteria:**
  1. Measure response times for selected critical API endpoints.
  2. Proposed target: At least 95% of 30 sequential requests to each selected critical API endpoint shall complete within 2 seconds under the defined test environment.
  3. Record average and percentile response times.
  4. Mark the target `[verify]` until approved.

### 6.2 Reliability and Availability

#### NFR-03: Application Reliability

- **Priority:** P1
- **Requirement:** The application shall handle supported user operations without unexpected application failures.
- **Acceptance Criteria:**
  1. Execute critical user workflows repeatedly.
  2. Record unexpected errors, crashes, and failed operations.
  3. Verify that failed operations do not incorrectly appear successful.
4. Proposed target: All critical P1 workflows shall pass in three consecutive test runs in the approved test environment. `[verify]`

#### NFR-04: Error Handling

- **Priority:** P1
- **Requirement:** The application and API shall provide appropriate responses when invalid or unsuccessful operations occur.
- **Acceptance Criteria:**
  1. Invalid inputs shall be tested.
  2. Unauthorized operations shall be tested.
  3. Documented error responses shall be checked.
  4. The application shall not expose unnecessary internal error details to users.

### 6.3 Security

#### NFR-05: Authentication and Authorization

- **Priority:** P1
- **Requirement:** Protected application and API resources shall enforce the authentication and authorization rules defined by the application.
- **Acceptance Criteria:**
  1. Unauthenticated access to protected resources shall be tested.
  2. Authenticated access shall be tested.
  3. Customer and administrator access shall be tested separately for resources and permissions verified in the application.
  4. Unauthorized requests shall not be treated as successful operations.

#### NFR-06: Sensitive Data Protection

- **Priority:** P1
- **Requirement:** Sensitive authentication and payment information shall be protected during application use and shall not be exposed through application responses or QA artifacts.
- **Acceptance Criteria:**
  1. Sensitive authentication and payment information shall not be exposed in application responses beyond the documented requirements.
  2. Passwords, access tokens, and sensitive payment details shall not appear in test logs, traces, reports, or screenshots.
  3. HTTPS shall be used for the documented application and API URLs.
  4. Sensitive data shall be handled securely during application testing.
5. Test credentials shall be managed through environment variables or approved secrets and shall not be committed to Git.

#### NFR-07: Input Validation

- **Priority:** P1
- **Requirement:** The application and API shall validate user-supplied input according to documented field constraints.
- **Acceptance Criteria:**
  1. Required fields shall be tested.
  2. Invalid formats shall be tested.
  3. Documented minimum and maximum field lengths shall be tested.
  4. Invalid input shall not be accepted as valid data.

### 6.4 Usability and Accessibility

#### NFR-08: User Interface Usability

- **Priority:** P2
- **Requirement:** The application shall provide understandable navigation and interaction elements.
- **Acceptance Criteria:**
  1. Primary navigation shall be accessible from the relevant pages.
  2. Form fields and actions shall have understandable labels or identifiers.
  3. Important workflow errors shall be observable by the user.
  4. Critical customer workflows shall be tested for usability issues.

#### NFR-09: Accessibility

- **Priority:** P2
- **Requirement:** The application should support basic accessibility practices for major user workflows.
- **Acceptance Criteria:**
  1. Run automated accessibility checks on selected critical pages.
  2. Check accessible names for important interactive controls.
  3. Check relevant image alternative text.
  4. Record accessibility violations and their severity.
  5. Target: zero critical or serious automated accessibility violations on selected smoke-test pages.

### 6.5 Compatibility

#### NFR-10: Browser Compatibility

- **Priority:** P1
- **Requirement:** The application shall support the agreed target browsers.
- **Acceptance Criteria:**
  1. Execute critical P1 UI tests in Chromium.
  2. Execute critical P1 UI tests in Firefox.
  3. Execute critical P1 UI tests in WebKit.
  4. Record browser-specific failures and rendering differences.

#### NFR-11: Responsive Layout

- **Priority:** P2
- **Requirement:** The application should maintain usable layouts across the agreed desktop and mobile viewport sizes.
- **Acceptance Criteria:**
  1. Test selected pages at desktop viewport sizes.
  2. Test selected pages at mobile viewport sizes.
  3. Check that important controls remain visible and usable.
  4. Record layout overflow and overlapping elements.
  5. Test the selected pages at desktop viewport `1366x768` and mobile viewport `390x844`.

### 6.6 Data Integrity

#### NFR-12: Data Consistency

- **Priority:** P1
- **Requirement:** Product, cart, customer, and invoice information shall remain consistent across supported application operations.
- **Acceptance Criteria:**
  1. Verify cart item quantities after updates.
  2. Verify calculated totals after cart changes.
  3. Verify invoice information against the submitted checkout data.
  4. Data belonging to one test user shall not unintentionally be accessible to or modify the data of another test user.
  5. Record any inconsistent or duplicated records.

---

## 7. Assumptions and Constraints

### 7.1 Assumptions

| ID | Assumption | Status |
|---|---|---|
| ASM-01 | The public Toolshop application is the target system for this QA project. | Evidence-supported |
| ASM-02 | The published OpenAPI specification is the initial source for API contract analysis. | Evidence-supported |
| ASM-03 | The application supports guest, customer, and administrator workflows. | Evidence-supported by feature inventory; permissions require verification |
| ASM-04 | Product, cart, favourite, invoice, and payment operations are supported by the documented API. | Evidence-supported by OpenAPI |
| ASM-05 | Some UI validation messages and role-specific restrictions may require additional live verification. | Open |
| ASM-06 | Proposed NFR performance thresholds are initial testing targets, not existing service-level guarantees. | Requires approval |

### 7.2 Constraints

1. The project shall use JavaScript or TypeScript with Playwright for UI and API automation.
2. Test credentials shall be stored in environment variables and shall not be committed to Git.
3. Requirements shall be traceable to test scenarios, test cases, and automated tests.
4. API endpoints and request structures shall be based on the published OpenAPI specification.
5. Unverified application behavior shall not be documented as confirmed functionality.

---

## 8. Open Questions and Verification Items

| ID | Open Question / Verification Item | Verification Method |
|---|---|---|
| OQ-01 | What exact validation messages appear during customer registration? | Live UI verification |
| OQ-02 | What are the exact minimum and maximum rules for registration fields in the UI? | UI and API verification |
| OQ-03 | What happens when a guest attempts to add a product to favourites? | Role-based UI testing |
| OQ-04 | What are the exact quantity limits for cart items? | Boundary value testing |
| OQ-05 | What happens when an out-of-stock product is added to the cart? | Live UI and API verification |
| OQ-06 | Which payment details are required for each payment method? | OpenAPI schema and live verification |
| OQ-07 | What are the exact billing field validation rules? | Live checkout verification |
| OQ-08 | What are the precise permissions for customer and administrator roles? | Role-based testing |
| OQ-09 | Which product, order, and user management actions are available to administrators? | Admin UI verification |
| OQ-10 | What are the exact browser and viewport support requirements? | Project scope confirmation |
| OQ-11 | What performance thresholds are acceptable for the target environment? | Stakeholder or project approval |
| OQ-12 | What are the exact error messages and response structures for all API validation failures? | OpenAPI and API execution |

---

## 9. Evidence Sources

The requirements in this document are initially derived from the following project evidence:

| Evidence ID | Source | Purpose |
|---|---|---|
| EVD-01 | `docs/evidence/feature-inventory.md` | Observed application pages, roles, fields, and actions |
| EVD-02 | `docs/evidence/api-inventory.md` | Documented API endpoints and operations |
| EVD-03 | `docs/evidence/openapi.json` | API request, response, and component schemas |
| EVD-04 | `docs/evidence/devtools-observations.md` | Live browser network observations |
| EVD-05 | `docs/evidence/screenshots/` | Visual evidence of inspected application pages and network requests |
| EVD-06 | `docs/requirements/requirements-analysis.md` | Initial requirements analysis |

### 9.1 Evidence and Verification Rules

1. Requirements based on observed application behavior shall reference the feature inventory or relevant screenshots.
2. API requirements shall reference the published OpenAPI specification.
3. Unverified assumptions shall remain marked for verification.
4. Differences between documented requirements and observed behavior shall be recorded for review.
5. This document shall be maintained through the version history in Section 10 and revised when additional evidence or verification results require changes.

---

## 10. Document Change History

| Version | Date | Description |
|---|---|---|
| 1.0 | 28 December 2026 | Initial SRS draft based on available feature inventory, OpenAPI specification, and DevTools evidence. |
| 1.1 | 28 December 2026 | Revised functional, API, and non-functional requirements following independent review SRS-R1. |

