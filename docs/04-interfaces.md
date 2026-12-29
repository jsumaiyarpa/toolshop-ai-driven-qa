# Toolshop Interface & Integration Specification

## Conventions
- Base UI URL: https://practicesoftwaretesting.com (bug-hunting target: https://bugs.practicesoftwaretesting.com)
- Base API URL: https://api.practicesoftwaretesting.com
- Authentication: Bearer JWT for operations requiring `apiAuth`.
- Contract source: `docs/evidence/openapi.json` (OpenAPI 5.0.0).
- HTTP methods, paths, security requirements, and response codes are based on the documented OpenAPI contract.
- `None` means no operation-level or root-level security requirement is declared in the OpenAPI contract.

| ID | Name | Method & Path | Auth | Request / Key Fields | Expected Success | Error Cases | Contract Test Focus | SRS Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| IF-01 | Register user | POST /users/register | None | first_name, last_name, email, password | 201 Created | 400, 401, 403, 409, 422 | Required fields, schema, duplicate registration | API-01 |
| IF-02 | Login | POST /users/login | None | email, password | 200 OK + token | 400, 401, 403, 423 | Token response and invalid credentials | API-02 |
| IF-03 | Current user | GET /users/me | Bearer | None | 200 OK profile | 401 | Authentication and profile schema | API-03 |
| IF-04 | List and filter products | GET /products; QUERY /products | None | by_brand, by_category, is_rental, between, sort, page | 200 OK paginated products | GET: 404, 405; QUERY: 415 | Query parameters, QUERY body, pagination and filters | API-04, API-05 |
| IF-05 | Product detail | GET /products/{productId} | None | productId | 200 OK product | 404, 405 | Required fields, types and invalid identifiers | API-11 |
| IF-06 | Search products | GET /products/search; QUERY /products/search | None | q (required), page | 200 OK paginated matches | GET: 404, 405; QUERY: 415 | Search query, request body and unmatched terms | API-06 |
| IF-07 | List categories | GET /categories | None | None | 200 OK | 404, 405 | Category response structure | FR-41 |
| IF-08 | List brands | GET /brands | None | None | 200 OK | 404, 405 | Brand ID and name structure | FR-41 |
| IF-09 | Create cart | POST /carts | None | None | 201 Created + cart ID | 404, 405, 422 | Cart creation and returned identifier | API-07 |
| IF-10 | Add cart item | POST /carts/{id} | None | id (path), product_id (required string), quantity (required integer) | 200 OK | 404, 405, 422 | Item addition, quantity and cart totals | API-07 |
| IF-11 | Get cart | GET /carts/{cartId} | None | cartId | 200 OK cart | 404, 405 | Cart and line-item consistency | API-07 |
| IF-12 | Manage favorites | GET /favorites; POST /favorites; GET /favorites/{favoriteId}; DELETE /favorites/{favoriteId} | Bearer | product_id for creation; favoriteId for detail/deletion | GET: 200; POST: 200; DELETE: 204 | 401, 404, 405, 409, 422 | Authentication, creation, retrieval, detail and deletion | API-08 |
| IF-13 | Create guest invoice | POST /invoices/guest | None | InvoiceRequest: 8 required fields (billing_street, billing_city, billing_state, billing_country, billing_postal_code, payment_method, payment_details, cart_id); guest_email, guest_first_name, guest_last_name | 200 OK | 422 | Required fields, payment method enum, payment_details variants and guest email format | API-09 |
| IF-14 | List invoices | GET /invoices | Bearer | page | 200 OK | 401, 404, 405 | Invoice listing and authentication | N/A - Out of SRS Scope |
| IF-15 | Submit contact | POST /messages | None | ContactRequest schema | 200 OK | 404, 405 | Contact request schema and submission response | N/A - Out of SRS Scope |
| IF-16 | Update cart quantity | PUT /carts/{cartId}/product/quantity | None | cartId (path), product_id (required string), quantity (required integer) | 200 OK | 404, 405, 422 | Quantity update and cart recalculation | API-07 |
| IF-17 | Remove cart item | DELETE /carts/{cartId}/product/{productId} | None | cartId, productId | 204 No Content | 401, 404, 405, 409, 422 | Item removal and cart consistency | API-07 |
| IF-18 | Delete cart | DELETE /carts/{cartId} | None | cartId | 204 No Content | 401, 404, 405, 409, 422 | Cart deletion and invalid cart handling | API-07 |
| IF-19 | Validate payment | POST /payment/check | None | PaymentRequest: payment_method, payment_details | 200 OK | No additional error responses documented | Payment method enum and payment_details variants | API-10 |
| IF-20 | Create product | POST /products | None | ProductRequest schema | 200 OK | 404, 405, 422 | Product creation request and response schema | API-12 |
| IF-21 | Update product | PUT /products/{productId} | None | productId, ProductRequest schema | 200 OK | 404, 405, 422 | Full product update and response schema | API-12 |
| IF-22 | Partially update product | PATCH /products/{productId} | None | productId, partial ProductRequest schema | 200 OK | 404, 405, 422 | Partial update and field validation | API-12 |
| IF-23 | Delete product | DELETE /products/{productId} | Bearer | productId; admin role required by operation description | 204 No Content | 401, 404, 405, 409, 422 | Authorization and product deletion | API-12 |

## Traceability Notes
- IF-14 and IF-15 are documented in the OpenAPI specification but do not have dedicated requirements in the current SRS.
- IF-07 and IF-08 are linked to FR-41, which covers product category and brand information.
- API-07 is represented by cart creation, item addition, retrieval, quantity update, item removal, and cart deletion.
- API-08 is represented by favorite collection retrieval, creation, retrieval by ID, and deletion.
- API-09 defines guest invoice creation through POST /invoices/guest.
- API-10 defines payment validation through POST /payment/check.
- API-12 is represented by product creation, full update, partial update, and deletion.
- Authentication reflects the OpenAPI security declarations. Product deletion explicitly declares `apiAuth`; the other listed product resource operations do not declare operation-level security.
- Response codes represent the documented OpenAPI contract and are not claims that every response has been observed during runtime testing.

