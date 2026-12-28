# Toolshop Interface & Integration Specification

## Conventions
- Base UI URL: https://practicesoftwaretesting.com (bug-hunting target: https://bugs.practicesoftwaretesting.com)
- Base API URL: https://api.practicesoftwaretesting.com
- Auth: Bearer JWT where required; test data created and cleaned up per run.

| ID | Name | Method & Path | Auth | Request / Key Fields | Expected Success | Error Cases | Contract Test Focus | SRS Ref |
| :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- | :--- |
| IF-01 | Register user | POST /users/register | None | first_name, last_name, email, password, address | 201 Created | 400/422 validation, 409 duplicate | Schema + validation rules | FR-AUTH-01 |
| IF-02 | Login | POST /users/login | None | email, password | 200 OK + token | 401 invalid creds | Token shape & expiry | FR-AUTH-02 |
| IF-03 | Current user | GET /users/me | Bearer | — | 200 OK profile | 401 unauthorized | Auth header enforcement | FR-AUTH-03 |
| IF-04 | List products | GET /products | None | page, sort, between | 200 OK paginated | 400 invalid query | Array + pagination schema | FR-CAT-01 |
| IF-05 | Product detail | GET /products/{id} | None | id | 200 OK product | 404 not found | Required fields & types | FR-CAT-02 |
| IF-06 | Search products | GET /products/search | None | q | 200 OK matches | 400/422 bad param | Empty & special-char query | FR-CAT-03 |
| IF-07 | List categories | GET /categories | None | — | 200 OK tree | 500 server error | Hierarchy structure | FR-CAT-04 |
| IF-08 | List brands | GET /brands | None | — | 200 OK list | 500 server error | ID/name contract | FR-CAT-05 |
| IF-09 | Create cart | POST /carts | Optional | — | 201 Created + id | 400 bad payload | Cart ID returned | FR-CART-01 |
| IF-10 | Add cart item | POST /carts/{id} | Optional | product_id, quantity | 200/201 updated | 404 cart/product, 422 qty | Total & qty recalculation | FR-CART-02 |
| IF-11 | Get cart | GET /carts/{id} | Optional | id | 200 OK cart | 404 not found | Line-item consistency | FR-CART-03 |
| IF-12 | Add favorite | POST /favorites | Bearer | product_id | 201 Created | 401 auth, 409 duplicate | Duplicate handling | FR-FAV-01 |
| IF-13 | Create invoice | POST /invoices | Bearer | billing, payment, items | 201 Created | 401 auth, 422 invalid | Order total match | FR-CHK-01 |
| IF-14 | List invoices | GET /invoices | Bearer | page | 200 OK list | 401 auth, 403 forbidden | User data isolation | FR-ORD-01 |
| IF-15 | Submit contact | POST /messages | None | name, email, subject, message | 200/201 sent | 422 missing fields | Required-field errors | FR-CNT-01 |