# Toolshop Requirements Analysis



## 1. Project Overview



**Application:** Toolshop  

**Website:** https://practicesoftwaretesting.com/  

**API Base URL:** https://api.practicesoftwaretesting.com  

**Purpose:** To analyze the application's functional requirements and define the scope for UI and API quality assurance.



## 2. Stakeholders and User Roles



| User Role | Description |

|---|---|

| Guest | A visitor who accesses the application without logging in. |

| Customer | An authenticated user who can access customer-related functionality. |

| New Customer | A newly registered customer using the application. |

| Admin | An administrator who accesses administrative functionality. |



## 3. Functional Requirements



### FR-01: Home Page

The system shall provide a public home page with navigation and access to the product catalogue.



### FR-02: Product Catalogue

The system shall allow users to browse available products.



### FR-03: Product Search and Sorting

The system shall provide product search and available sorting functionality.



### FR-04: Product Details

The system shall display details of a selected product.



### FR-05: Shopping Cart

The system shall support adding products to the shopping cart and managing cart items.



### FR-06: Customer Registration

The system shall provide a registration mechanism for new customers.



### FR-07: Customer Authentication

The system shall allow registered customers to log in and access authenticated functionality.



### FR-08: Customer Account

The system shall provide customer-related account and profile functionality.



### FR-09: Checkout

The system shall provide checkout functionality, including billing and payment steps.



### FR-10: Favourites

The system shall provide functionality for managing favourite products.



### FR-11: Admin Authentication

The system shall provide an authentication mechanism for administrators.



### FR-12: Admin Management

The system shall provide administrative interfaces for managing available application resources.



### FR-13: REST API

The system shall expose REST API endpoints for resources including products, users, carts, categories, brands, favourites, invoices and reports.



## 4. API Requirements



The API requirements will be derived from the provided OpenAPI specification.



Key API resource groups:



\- Authentication and Users

\- Products and Product Specifications

\- Categories

\- Brands

\- Shopping Carts

\- Favourites

\- Invoices

\- Payment

\- Messages

\- Reports



API testing shall consider:



\- HTTP methods and endpoint behavior.

\- Request parameters and payload validation.

\- Response status codes and response schemas.

\- Authentication and authorization.

\- Positive and negative test scenarios.

\- Error handling and data consistency.



## 5. Non-Functional Requirements



### NFR-01: Usability

The application should provide understandable navigation and user interfaces.



### NFR-02: Reliability

The application should handle valid and invalid user actions consistently.



### NFR-03: Security

Authentication and role-based access should be evaluated to ensure users cannot access unauthorized functionality.



### NFR-04: Performance

Response times for important UI operations and API requests should be evaluated.



### NFR-05: Compatibility

The application should be evaluated for compatibility with supported browsers and screen sizes.



### NFR-06: Data Integrity

Product, cart, customer and order data should remain consistent across relevant operations.



## 6. QA Scope



**In Scope:**

\- Guest user workflows.

\- Customer registration and login.

\- Customer shopping and checkout workflows.

\- Admin functionality.

\- Product catalogue and product details.

\- Shopping cart and favourites.

\- REST API testing.

\- Functional, negative and integration testing.

\- UI automation and API automation.



**Out of Scope:**

\- Internal implementation changes to the production application.

\- Testing third-party services independently of their integration with Toolshop.



## 7. Assumptions and Constraints



\- The deployed Toolshop application is the target for exploration and testing.

\- The provided OpenAPI JSON is the reference for API endpoint discovery.

\- Testing activities will use authorized test accounts.

\- Application behavior and requirements will be verified through exploration and evidence.

\- No unverified functionality will be reported as successfully tested.



## 8. Evidence Sources



\- `docs/evidence/feature-inventory.md`

\- `docs/evidence/api-inventory.md`

\- `docs/evidence/openapi.json`

\- `docs/evidence/screenshots/`






