# Toolshop System Architecture and Design

## 1. Document Information

| Item | Description |
|---|---|
| Project | Toolshop E-Commerce Application |
| Application URL | https://practicesoftwaretesting.com/ |
| API Base URL | https://api.practicesoftwaretesting.com |
| API Version | 5.0.0 |
| Document | System Architecture and Design |
| Related Document | `docs/01-srs.md` |
| Evidence Sources | API Inventory, OpenAPI Specification, DevTools Observations, Feature Inventory |

## 2. System Overview

Toolshop is a web-based e-commerce application that allows visitors to browse products, search and filter the catalogue, manage shopping carts and favourites, register customer accounts, and complete checkout activities.

The application exposes an API that supports product, category, brand, user, cart, favourite, invoice, payment, message, and reporting operations.

The architecture is documented from externally observable application behavior and the available API specification. Internal implementation details that cannot be verified from the available evidence are explicitly identified as unknown.

### 2.1 System Context

The main external actors are:

- Guest: Browses products and uses publicly available shopping functionality.
- Customer: Uses authenticated customer functionality, including account and shopping features.
- New Customer: Registers an account and proceeds to customer functionality.
- Admin: Accesses administrative functionality.

The following diagram illustrates the observed system boundary.

```mermaid
flowchart TB
    Guest["Guest"]
    Customer["Customer"]
    NewCustomer["New Customer"]
    Admin["Admin"]

    subgraph Toolshop["Toolshop E-Commerce System"]
        Web["Web Application<br/>practicesoftwaretesting.com"]
        API["Toolshop API<br/>api.practicesoftwaretesting.com"]
    end

    Guest --> Web
    Customer --> Web
    NewCustomer --> Web
    Admin --> Web

    Web -->|"HTTP requests"| API
    API -->|"JSON responses"| Web
```

The diagram represents the observed frontend-to-API relationship. The internal database, hosting infrastructure, and backend framework have not been independently verified.

## 3. High-Level Application Architecture

The available evidence supports a logical separation between the browser-based application and the API.

### 3.1 Logical Components

| Component | Responsibility | Evidence |
|---|---|---|
| Web Application | Presents pages, navigation, product catalogue, customer interfaces, and administrative interfaces | Feature inventory and screenshots |
| API Interface | Provides endpoints for application resources and operations | OpenAPI specification and API inventory |
| Authentication Interface | Supports login, registration, current-user retrieval, and logout | API inventory and DevTools observations |
| Product Resource | Provides product information and related operations | Products API response |
| Category Resource | Provides category and subcategory information | Categories tree API response |
| Brand Resource | Provides brand information | Brands API response |
| Shopping Resource | Supports cart, favourites, invoices, and payment operations | API inventory |

### 3.2 Logical Architecture Diagram

```mermaid
flowchart TB
    User["Application Users"]

    subgraph Browser["Browser Layer"]
        UI["Toolshop Web Interface"]
        Pages["Home, Catalogue, Product Details"]
        Account["Registration, Login, Profile"]
        Shopping["Cart, Favourites, Checkout"]
        AdminUI["Administrative Interfaces"]
    end

    subgraph API["Toolshop API"]
        Auth["Users and Authentication"]
        Products["Products and Specifications"]
        Categories["Categories and Brands"]
        Cart["Shopping Carts and Favourites"]
        Orders["Invoices and Payment"]
        Other["Messages and Reports"]
    end

    User --> UI
    UI --> Pages
    UI --> Account
    UI --> Shopping
    UI --> AdminUI

    Pages --> Products
    Pages --> Categories
    Account --> Auth
    Shopping --> Cart
    Shopping --> Orders
    AdminUI --> API

    API --> Auth
    API --> Products
    API --> Categories
    API --> Cart
    API --> Orders
    API --> Other
```

**Architecture limitation:** This is a logical view of the observed application and API resources. It does not claim that these resources are implemented as separate backend services or that the frontend uses a particular framework.

## 4. API Communication Architecture

The web application communicates with the Toolshop API using HTTP requests and receives responses.

The API base URL is:

`https://api.practicesoftwaretesting.com`

The API inventory identifies version 5.0.0.

### 4.1 Observed API Interactions

| API Endpoint | Method | Observed Result | Purpose |
|---|---|---|---|
| `/products` | QUERY | 200 OK | Retrieve paginated product information |
| `/brands` | GET | 200 OK | Retrieve brand information |
| `/categories/tree` | GET | 200 OK | Retrieve hierarchical categories |
| `/product-specs/names` | GET | 200 OK | Retrieve product specification names |
| `/users/me` | GET | 401 Unauthorized | Retrieve authenticated customer information |
| Localization resource `en.json` | Not documented | 200 OK | Load English localization resource |

The products response was observed to contain a JSON `data` array with pagination information. The captured response showed page 1, 9 products per page, 47 total products, and 6 pages.

The category tree response contained three top-level categories and 16 subcategories.

The `/users/me` endpoint returned HTTP 401 when accessed as a guest, demonstrating that the endpoint requires authentication.

**Note:** The `QUERY` method is retained as recorded in the DevTools evidence and API inventory. It should not be silently interpreted as GET.

## 5. Authentication and Authorization Flow

The API inventory identifies the following authentication-related endpoints:

| Endpoint | Method | Purpose |
|---|---|---|
| `/users/register` | POST | Register a customer |
| `/users/login` | POST | Authenticate a customer |
| `/users/me` | GET | Retrieve current customer information |
| `/users/logout` | GET | Invalidate the authentication token |
| `/users/refresh` | GET | Retrieve a refreshed token |
| `/users/forgot-password` | POST | Request password recovery |
| `/users/change-password` | POST | Change a password |

### 5.1 Observed Guest Authentication Behavior

During browser exploration, the guest request to `/users/me` returned:

- HTTP Status: `401 Unauthorized`
- Response: `{"message":"Unauthorized"}`

This confirms that unauthenticated users cannot retrieve current customer profile information through this endpoint.

### 5.2 Authentication Flow Diagram

```mermaid
flowchart TD
    Start["User opens Toolshop"]
    Guest["Guest browsing"]
    Login["User submits login credentials"]
    Request["POST /users/login"]
    Result{"Authentication successful?"}
    Authenticated["Authenticated customer"]
    Profile["GET /users/me"]
    Logout["GET /users/logout"]
    End["Session ended"]

    Start --> Guest
    Guest --> Login
    Login --> Request
    Request --> Result
    Result -->|"Yes"| Authenticated
    Result -->|"No"| Guest
    Authenticated --> Profile
    Profile --> Logout
    Logout --> End
```

This diagram illustrates the logical authentication workflow based on the documented endpoints.

The precise token storage mechanism, token format, expiration behavior, refresh conditions, and authorization implementation require further verification from the OpenAPI security definitions or application behavior. They are not assumed here.

## 6. API-to-Requirement Mapping

The following table connects selected SRS requirements with relevant API operations.

| SRS Requirement | Related API Endpoint | Method | Testing Focus |
|---|---|---|---|
| API-01: Customer Registration | `/users/register` | POST | Valid and invalid registration |
| API-02: Customer Login | `/users/login` | POST | Valid and invalid authentication |
| API-03: Retrieve Authenticated Customer | `/users/me` | GET | Guest rejection and authenticated access |
| API-04: Retrieve Products | `/products` | GET / QUERY | Product response and pagination |
| API-05: Filter and Query Products | `/products` | QUERY | Filter and query parameters |
| API-06: Search Products | `/products/search` | GET / QUERY | Search results and invalid queries |
| API-07: Manage Shopping Cart | `/carts` | POST / GET / PUT / DELETE | Cart creation, updates, and removal |
| API-08: Manage Favourites | `/favorites` | GET / POST / DELETE | Add, retrieve, and remove favourites |
| API-09: Create Guest Invoice | `/invoices/guest` | POST | Guest invoice creation |
| API-10: Validate Payment Information | `/payment/check` | POST | Valid and invalid payment data |
| API-11: Retrieve Product Details | `/products/{productId}` | GET | Valid and invalid product identifiers |
| API-12: Manage Product Resources | `/products` and `/products/{productId}` | GET / POST / PUT / PATCH / DELETE | Product resource operations |

The endpoint methods above are based on the API inventory. The exact request and response contracts should be taken from `docs/evidence/openapi.json`.

## 7. Data and Persistence Considerations

The available API specification and observations identify several business resources:

- Users
- Products
- Categories
- Brands
- Product specifications
- Shopping carts
- Favourites
- Invoices
- Messages

These resources indicate the application's main data domains.

However, the available evidence does not establish the underlying database technology, physical database schema, table relationships, or persistence implementation.

A detailed data-flow and entity relationship analysis should therefore be documented separately in the data design deliverable.

## 8. Testability Considerations

The architecture and available API interfaces provide several opportunities for systematic quality assurance.

| Area | Testability Consideration | Proposed QA Activity |
|---|---|---|
| Web Interface | User workflows can be exercised through browser interactions | Playwright UI tests |
| API Interface | Resource endpoints can be tested independently | Playwright API tests |
| Authentication | Guest and authenticated access can be compared | Positive and negative authentication tests |
| Product Catalogue | Product data supports pagination, searching, and filtering | Functional and boundary testing |
| Shopping Cart | Cart operations involve state changes | State transition and data consistency testing |
| Favourites | Favourite operations require correct user and product associations | Integration testing |
| Checkout | Billing, payment, and invoice operations form a multi-step workflow | End-to-end testing |
| Administrative Interface | Administrative operations require access control | Role-based authorization testing |
| Browser Compatibility | The application is browser-based | Chromium, Firefox, and WebKit testing |
| Accessibility | UI controls and navigation require accessibility evaluation | Automated accessibility smoke testing |

## 9. Architecture-Related Risks

| Risk ID | Risk | Potential Impact | Proposed Mitigation |
|---|---|---|---|
| AR-01 | Internal frontend and backend implementation details are not verified | Incorrect architectural assumptions | Document only observable behavior and verified specifications |
| AR-02 | Authentication behavior differs between guest and authenticated sessions | Unauthorized access or false test failures | Maintain separate guest and authenticated test contexts |
| AR-03 | Product and category data may change over time | Unstable automated test results | Use verified test data and avoid hardcoded assumptions about catalogue contents |
| AR-04 | Shopping operations modify application state | Test interference and data inconsistency | Use isolated test accounts and controlled setup and cleanup |
| AR-05 | API response structures may change | Contract-related test failures | Validate responses against the available OpenAPI specification |
| AR-06 | Browser-specific behavior may differ | Cross-browser defects | Execute critical UI tests across supported browsers |
| AR-07 | Authentication credentials may be exposed through automation artifacts | Security and privacy risks | Use environment variables and protected CI secrets |

## 10. Architecture Decisions and Related Documents

The following project decisions support the QA architecture:

| Decision | Reference |
|---|---|
| Playwright with JavaScript as the automation framework | `docs/05-adr/0001-framework.md` |
| Environment-based credential management | `docs/05-adr/0002-test-data-and-auth.md` |
| Isolated test accounts and browser contexts | `docs/05-adr/0002-test-data-and-auth.md` |

The automation architecture will use Playwright for browser-based and API testing, with reusable test components and CI integration planned as described in ADR-001.

## 11. Evidence Sources

The architecture analysis is based on:

1. `docs/01-srs.md`
2. `docs/requirements/requirements-analysis.md`
3. `docs/evidence/api-inventory.md`
4. `docs/evidence/openapi.json`
5. `docs/evidence/devtools-observations.md`
6. `docs/evidence/feature-inventory.md`
7. `docs/05-adr/0001-framework.md`
8. `docs/05-adr/0002-test-data-and-auth.md`
9. `docs/evidence/screenshots/`

## 12. Limitations and Verification Items

The following details require additional investigation before they can be documented as confirmed architectural facts:

- Frontend framework and internal component structure.
- Backend framework and service organization.
- Database technology and physical data model.
- Hosting and deployment infrastructure.
- Exact authentication token storage and lifecycle.
- Internal authorization and role enforcement mechanisms.
- Detailed data flows between application resources.

These items should remain verification points rather than being presented as established facts.

---

**Document Status:** Architecture analysis prepared from available application, API, and QA evidence.