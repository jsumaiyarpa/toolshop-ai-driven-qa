# Toolshop Data Flow and Data Design

## 1. Document Information

| Item | Description |
|---|---|
| Project | Toolshop E-Commerce Application |
| Document | Data Flow and Data Design |
| Related Documents | `docs/01-srs.md`, `docs/02-architecture.md` |
| API Version | 5.0.0 |
| Data Source | Published OpenAPI specification and application evidence |
| Document Status | Logical data design for QA analysis |

## 2. Purpose and Scope

This document describes the logical data flows and data relationships relevant to testing the Toolshop e-commerce application.

It includes:

- Context-level Data Flow Diagram (DFD Level 0).
- Detailed Data Flow Diagram (DFD Level 1).
- Logical data stores and processes.
- Entity Relationship Diagram (ERD).
- Primary keys, foreign keys, and relationship cardinalities.
- Data-related QA testing ideas.

**Important design limitation:** The diagrams represent a proposed logical data model derived from the published OpenAPI specification and observed application functionality. They do not represent a verified physical database schema. Internal database tables, storage technology, and implementation-level relationships have not been independently confirmed.

## 3. Data Flow Diagram — Level 0

### 3.1 External Entities

| Entity ID | External Entity | Description |
|---|---|---|
| E1 | Guest | Browses products and performs permitted guest shopping and checkout activities. |
| E2 | Customer | Uses authenticated shopping, account, cart, and favourite functionality. |
| E3 | Administrator | Accesses permitted administrative management operations. |

### 3.2 Context-Level DFD

The following diagram represents Toolshop as a single system and illustrates the main information exchanges with external entities.

```mermaid
flowchart LR
    Guest["E1: Guest"]
    Customer["E2: Customer"]
    Admin["E3: Administrator"]

    Toolshop(("Toolshop E-Commerce System"))

    Guest -->|"Product searches, cart actions, guest details"| Toolshop
    Toolshop -->|"Product information, cart results, checkout response"| Guest

    Customer -->|"Registration, login, shopping and account requests"| Toolshop
    Toolshop -->|"Authentication results, product data, cart and invoice information"| Customer

    Admin -->|"Admin login and management requests"| Toolshop
    Toolshop -->|"Dashboard data and management results"| Admin
```

### 3.3 Main Data Flows

| Flow ID | Source | Destination | Data Description |
|---|---|---|---|
| DF-01 | Guest | Toolshop | Product search, browsing, and permitted shopping requests |
| DF-02 | Toolshop | Guest | Product information and guest checkout responses |
| DF-03 | Customer | Toolshop | Registration, authentication, cart, and favourite requests |
| DF-04 | Toolshop | Customer | User information, product details, cart results, and invoice information |
| DF-05 | Administrator | Toolshop | Administrative authentication and resource management requests |
| DF-06 | Toolshop | Administrator | Administrative dashboard information and management responses |

## 4. Data Flow Diagram — Level 1

### 4.1 Internal Processes

| Process ID | Process Name | Description | Related Requirements |
|---|---|---|---|
| P1 | Manage Users and Authentication | Handles registration, login, current-user retrieval, and authentication-related operations. | FR-06, FR-07, API-01, API-02, API-03 |
| P2 | Manage Product Catalogue | Retrieves products, categories, brands, product details, and search results. | FR-02, FR-03, FR-04, FR-40, FR-41, API-04, API-05, API-06, API-11 |
| P3 | Manage Shopping Cart | Creates carts, adds products, retrieves cart information, updates quantities, and removes items. | FR-05, FR-42, API-07 |
| P4 | Manage Favourite Products | Retrieves, adds, and removes customer favourite products. | FR-10, FR-26, FR-27, API-08 |
| P5 | Process Checkout and Invoices | Handles billing information, payment validation, invoice creation, and checkout results. | FR-28 to FR-33, API-09, API-10 |
| P6 | Manage Administrative Resources | Supports permitted administrative product, order, and user management operations. | FR-34 to FR-39, API-12 |

### 4.2 Logical Data Stores

The following data stores are logical representations of the information managed by the application. They are not claims about actual database tables.

| Store ID | Logical Data Store | Main Information |
|---|---|---|
| D1 | User Records | User identifiers, profile information, and authentication-related information |
| D2 | Product Catalogue Records | Product, category, brand, and specification information |
| D3 | Shopping Cart Records | Cart identifiers, product references, and quantities |
| D4 | Favourite Records | Favourite identifiers, user references, and product references |
| D5 | Invoice Records | Billing information, invoice details, line items, totals, and status |

### 4.3 Level 1 DFD

```mermaid
flowchart TB
    Guest["E1: Guest"]
    Customer["E2: Customer"]
    Admin["E3: Administrator"]

    P1(("P1: Manage Users and Authentication"))
    P2(("P2: Manage Product Catalogue"))
    P3(("P3: Manage Shopping Cart"))
    P4(("P4: Manage Favourite Products"))
    P5(("P5: Process Checkout and Invoices"))
    P6(("P6: Manage Administrative Resources"))

    D1[("D1: User Records")]
    D2[("D2: Product Catalogue Records")]
    D3[("D3: Shopping Cart Records")]
    D4[("D4: Favourite Records")]
    D5[("D5: Invoice Records")]

    Guest -->|"Registration or permitted access requests"| P1
    Customer -->|"Login and account requests"| P1
    P1 <-->|"User information"| D1
    P1 -->|"Authentication result"| Customer

    Guest -->|"Browse and search requests"| P2
    Customer -->|"Product browsing requests"| P2
    Admin -->|"Product management requests"| P6
    P2 <-->|"Product, category, brand and specification data"| D2
    P2 -->|"Product information"| Guest
    P2 -->|"Product information"| Customer

    Guest -->|"Permitted cart requests"| P3
    Customer -->|"Cart and quantity operations"| P3
    P3 <-->|"Cart and cart-item information"| D3
    P3 -->|"Cart information"| Guest
    P3 -->|"Cart information"| Customer

    Customer -->|"Favourite operations"| P4
    P4 <-->|"Favourite information"| D4
    P4 -->|"Updated favourite list"| Customer
    P4 <--|"Product information"| D2

    Guest -->|"Guest checkout details"| P5
    Customer -->|"Billing and payment information"| P5
    P5 <-->|"Cart information"| D3
    P5 <--|"Product information"| D2
    P5 -->|"Invoice and checkout result"| Guest
    P5 -->|"Invoice and checkout result"| Customer
    P5 -->|"Invoice records"| D5

    Admin -->|"Administrative management requests"| P6
    P6 <-->|"User information"| D1
    P6 <-->|"Product and catalogue information"| D2
    P6 <-->|"Invoice and order information"| D5
    P6 -->|"Management results"| Admin
```

### 4.4 Data Flow Explanations

**P1 — Manage Users and Authentication**

The application receives registration or login information and processes the relevant user operation. The API exposes `POST /users/register`, `POST /users/login`, and `GET /users/me`.

**P2 — Manage Product Catalogue**

The application retrieves product, category, brand, and product specification information. Relevant API operations include `/products`, `/products/search`, `/categories/tree`, `/brands`, and `/product-specs/names`.

**P3 — Manage Shopping Cart**

The cart process supports cart creation, product addition, quantity updates, item removal, retrieval, and cart deletion. The documented add-item and quantity-update requests contain `product_id` and `quantity`.

**P4 — Manage Favourite Products**

The favourites process supports retrieving favourite records, adding a product, and removing a favourite. The documented favourite response includes `user_id` and `product_id`.

**P5 — Process Checkout and Invoices**

The checkout process uses cart information, billing details, and payment information to perform the applicable invoice operation. Guest invoice creation additionally supports guest identity fields.

**P6 — Manage Administrative Resources**

The administrative process represents permitted product, user, and order management activities. The exact role permissions and available management actions must be verified against the live application.

## 5. Entity Relationship Diagram

### 5.1 Modeling Approach

The ERD is a proposed logical model based on the available API schemas.

The following rules are used:

1. Identifiers exposed as `id` are treated as logical primary keys where appropriate.
2. Explicit fields such as `user_id`, `product_id`, and `invoice_id` are represented as foreign-key candidates.
3. Relationships supported by documented request or response fields are distinguished from proposed relationships.
4. Cart relationships are modeled logically using the documented cart operations and request fields, not presented as verified database constraints.
5. Payment details are treated as checkout request information; a separate persistent payment table is not assumed.

### 5.2 Logical ER Diagram

```mermaid
erDiagram
    USER ||--o{ FAVORITE : saves
    PRODUCT ||--o{ FAVORITE : appears_in

    USER o|--o{ INVOICE : associated_with
    INVOICE ||--o{ INVOICE_LINE : contains
    PRODUCT ||--o{ INVOICE_LINE : referenced_by

    BRAND ||--o{ PRODUCT : associated_with
    CATEGORY ||--o{ PRODUCT : classifies
    CATEGORY o|--o{ CATEGORY : parent_of

    PRODUCT ||--o{ PRODUCT_SPEC : has

    CART ||--o{ CART_ITEM : contains
    PRODUCT ||--o{ CART_ITEM : selected_in

    USER {
        string id PK
        string first_name
        string last_name
        string email
        string address
        string phone
    }

    PRODUCT {
        string id PK
        string name
        string description
        number price
        string category_id FK
        string brand_id FK
        boolean in_stock
    }

    BRAND {
        string id PK
        string name
        string slug
    }

    CATEGORY {
        string id PK
        string parent_id FK
        string name
        string slug
    }

    FAVORITE {
        string id PK
        string user_id FK
        string product_id FK
    }

    CART {
        string id PK
    }

    CART_ITEM {
        string id PK
        string cart_id FK
        string product_id FK
        integer quantity
    }

    INVOICE {
        string id PK
        string user_id FK
        string invoice_number
        string payment_method
        number subtotal
        number total
        string status
    }

    INVOICE_LINE {
        string id PK
        string invoice_id FK
        string product_id FK
        integer quantity
        number unit_price
    }

    PRODUCT_SPEC {
        string id PK
        string product_id FK
        string spec_name
        string spec_value
        string spec_unit
    }
```

**ERD limitation:** The diagram includes logical foreign-key candidates and proposed cart relationships. The published schemas do not expose all these relationships as physical database constraints. In particular, `CartResponse` and `CartItemResponse` expose only an `id` field in the inspected schemas. The cart-to-item and item-to-product relationships must therefore be treated as proposed logical relationships.

The invoice response documents `user_id`, but guest invoice records may have different user association behavior. Guest identity fields are documented on the guest invoice request and should not be assumed to be persistent columns in the invoice record.

### 5.3 Entity and Attribute Reference

| Entity | Primary Key | Foreign Keys / Relationship Fields | Evidence |
|---|---|---|---|
| User | `id` | — | `UserResponse` |
| Product | `id` | `category_id`, `brand_id` | `ProductRequest`, `ProductResponse` |
| Brand | `id` | — | `BrandResponse` |
| Category | `id` | `parent_id` | `CategoryResponse` |
| Favourite | `id` | `user_id`, `product_id` | `FavoriteResponse` |
| Cart | `id` | — | `CartResponse` |
| Cart Item | `id` | `cart_id`, `product_id` (proposed) | Cart endpoint paths and add-item request |
| Invoice | `id` | `user_id` | `InvoiceResponse` |
| Invoice Line | `id` | `invoice_id`, `product_id` | `InvoiceLineResponse` |
| Product Specification | `id` | `product_id` | `ProductSpecResponse` |

### 5.4 Relationship and Cardinality Analysis

| Relationship | Cardinality | Basis |
|---|---|---|
| User to Favourite | One-to-many | Favourite response includes `user_id` |
| Product to Favourite | One-to-many | Favourite response includes `product_id` |
| User to Invoice | One-to-many, where associated | Invoice response includes `user_id` |
| Invoice to Invoice Line | One-to-many | Invoice line includes `invoice_id` |
| Product to Invoice Line | One-to-many | Invoice line includes `product_id` |
| Brand to Product | One-to-many, logical | Product request includes `brand_id` |
| Category to Product | One-to-many, logical | Product request includes `category_id` |
| Category to Subcategory | One-to-many, logical | Category response includes `parent_id` |
| Product to Product Specification | One-to-many | Product specification includes `product_id` |
| Cart to Cart Item | One-to-many, proposed | Cart-specific item operations |
| Product to Cart Item | One-to-many, proposed | Add-item request includes `product_id` |

The cardinalities describe the proposed logical relationships for data-oriented testing. They should not be interpreted as verified database constraints.

## 6. Data Validation and Integrity Considerations

The following data integrity conditions are relevant to QA:

| ID | Integrity Rule | Related Requirements |
|---|---|---|
| DI-01 | A favourite record should reference a valid customer and product. | FR-26, FR-27, API-08 |
| DI-02 | Cart item operations should use valid cart and product identifiers. | FR-05, API-07 |
| DI-03 | Cart item quantities should be validated against supported quantity rules. | FR-42, API-07 |
| DI-04 | Product category and brand references should correspond to available catalogue records. | FR-40, FR-41 |
| DI-05 | Invoice line items should reference the corresponding invoice and product. | FR-29, FR-32 |
| DI-06 | Invoice quantities and prices should be consistent with the applicable checkout information. | FR-42, NFR-12 |
| DI-07 | Guest invoice requests should contain valid guest identity and billing information where required. | FR-32, API-09 |
| DI-08 | Unauthenticated users should not access protected customer information. | API-03, NFR-05 |
| DI-09 | Administrative operations should enforce verified role permissions. | FR-34 to FR-38 |
| DI-10 | Sensitive authentication and payment information should not be exposed in QA artifacts. | FR-31, NFR-06 |

## 7. Data-Related QA Testing Ideas

The following testing ideas are derived from the logical data model and documented API operations.

| Test ID | Testing Idea | Expected Result | Related Requirement |
|---|---|---|---|
| DT-01 | Add a valid product to a customer's favourites. | The favourite is created and references the correct product. | FR-26, API-08 |
| DT-02 | Retrieve a customer's favourites. | Only the applicable customer's favourite records are returned. | FR-26, API-08 |
| DT-03 | Remove an existing favourite. | The removed favourite no longer appears in the updated list. | FR-27, API-08 |
| DT-04 | Attempt to create a favourite using an invalid product ID. | The API rejects or appropriately handles the invalid reference. | API-08 |
| DT-05 | Add a product to a cart with a valid quantity. | The cart operation succeeds and the item is represented correctly. | FR-05, API-07 |
| DT-06 | Update a cart item's quantity. | The updated quantity is reflected in subsequent cart retrieval. | FR-42, API-07 |
| DT-07 | Remove a product from a cart. | The selected product is no longer present in the cart. | FR-05, API-07 |
| DT-08 | Submit a cart quantity update with zero, negative, or invalid quantity values. | Invalid quantities are rejected or handled according to the documented contract. | API-07 |
| DT-09 | Retrieve a product using a valid and invalid identifier. | Valid identifiers return the appropriate product; invalid identifiers return the documented error. | API-11 |
| DT-10 | Verify a product's category and brand information. | The displayed associations correspond to the selected product. | FR-41 |
| DT-11 | Create an invoice containing valid billing and payment information. | The response contains the appropriate invoice information. | FR-29, FR-31, API-09 |
| DT-12 | Submit a guest invoice with missing or invalid guest identity information. | The request is validated according to the documented schema. | FR-32, API-09 |
| DT-13 | Compare invoice line quantities and prices with the submitted cart information. | The returned invoice information is consistent with the applicable checkout data. | FR-42, NFR-12 |
| DT-14 | Attempt to access a customer's protected information without authentication. | The API denies unauthorized access. | API-03, NFR-05 |
| DT-15 | Attempt to access one customer's shopping data using another customer's session. | Data isolation is maintained according to verified authorization rules. | NFR-05, NFR-12 |

**Testing note:** Where the OpenAPI specification does not define exact validation rules, the test should record the observed response and compare it with the approved requirement rather than assuming an undocumented status code or business rule.

## 8. Data Design Risks and Limitations

| Risk ID | Risk | Potential Impact | Mitigation |
|---|---|---|---|
| DR-01 | Physical database schema is unavailable. | Logical relationships may differ from implementation. | Use the ERD as a QA model, not a database specification. |
| DR-02 | Cart response schemas expose limited fields. | Cart relationships cannot be fully verified from response schemas alone. | Validate cart operations through API responses and live application behavior. |
| DR-03 | Guest invoice identity fields are request-specific. | Incorrect assumptions about guest data persistence. | Verify guest invoice responses without assuming undocumented storage fields. |
| DR-04 | Product and catalogue data may change. | Tests may become unstable if they rely on fixed records. | Use controlled and verified test data where possible. |
| DR-05 | Customer data may be shared across test sessions. | Data contamination and unreliable results. | Use isolated browser contexts and authorized test accounts. |
| DR-06 | Payment information is sensitive. | Exposure through test reports or diagnostic artifacts. | Use approved test data and redact sensitive information. |

## 9. Evidence Sources

The data design is based on the following project evidence:

1. `docs/01-srs.md`
2. `docs/02-architecture.md`
3. `docs/requirements/requirements-analysis.md`
4. `docs/evidence/api-inventory.md`
5. `docs/evidence/openapi.json`
6. `docs/evidence/devtools-observations.md`
7. `docs/evidence/feature-inventory.md`
8. `docs/05-adr/0002-test-data-and-auth.md`

### 9.1 Important OpenAPI Schemas

The following schemas were inspected during preparation:

- `UserRequest` and `UserResponse`
- `ProductRequest` and `ProductResponse`
- `BrandRequest` and `BrandResponse`
- `CategoryRequest` and `CategoryResponse`
- `FavoriteRequest`, `FavoriteResponse`, and `FavoriteWithProductResponse`
- `CartResponse` and `CartItemResponse`
- `InvoiceRequest` and `InvoiceResponse`
- `InvoiceLineResponse`
- `PaymentRequest`
- `ProductSpecRequest` and `ProductSpecResponse`

Relevant cart operations inspected:

- `POST /carts`
- `POST /carts/{id}`
- `GET /carts/{cartId}`
- `PUT /carts/{cartId}/product/quantity`
- `DELETE /carts/{cartId}`
- `DELETE /carts/{cartId}/product/{productId}`

Relevant invoice operations inspected:

- `POST /invoices`
- `POST /invoices/guest`
- `GET /invoices`
- `GET /invoices/{invoiceId}`
- `PUT /invoices/{invoiceId}`
- `PATCH /invoices/{invoiceId}`
- `PUT /invoices/{invoiceId}/status`

## 10. Conclusion

This document establishes a logical data-flow and data relationship model for the Toolshop QA project.

The Level 0 and Level 1 DFDs describe the main external interactions, internal processes, and logical data stores. The ERD identifies the primary entities and relationships relevant to product management, user accounts, favourites, shopping carts, and checkout.

The proposed model provides a foundation for data integrity testing, API contract validation, authorization testing, and end-to-end shopping workflow verification.

Physical database relationships and undocumented business rules remain subject to further verification.