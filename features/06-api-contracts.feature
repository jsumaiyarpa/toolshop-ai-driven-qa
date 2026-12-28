@acceptance @api
Feature: Toolshop API contract and operations

  @API-01 @P1
  Scenario: Register a customer using the API
    Given a registration request contains first_name, last_name, email and password
    When POST /users/register is submitted with valid unique data
    Then the response matches the documented user response

  @API-01 @negative
  Scenario: Reject invalid or duplicate API registration
    Given an API registration request contains invalid or duplicate data
    When POST /users/register is submitted
    Then the request is rejected according to the documented contract

  @API-02 @P1
  Scenario: Authenticate a customer using the API
    Given a customer has valid email and password credentials
    When POST /users/login is submitted
    Then the documented authentication response contains access token information

  @API-02 @negative
  Scenario: Reject invalid API login credentials
    Given invalid customer credentials are supplied
    When POST /users/login is submitted
    Then successful authentication is not returned

  @API-03 @P1
  Scenario: Retrieve the authenticated customer
    Given a valid authentication token is available
    When GET /users/me is submitted with the token
    Then the documented 200 response returns authenticated customer information

  @API-03 @negative
  Scenario: Reject unauthenticated customer retrieval
    Given no valid authentication token is supplied
    When GET /users/me is submitted
    Then the documented 401 response is returned

  @API-04 @P1
  Scenario: Retrieve paginated products
    Given the product API is available
    When GET /products is submitted with a valid page parameter
    Then product data and pagination information match ProductResponse

  @API-04 @boundary
  Scenario: Verify product pagination boundaries
    Given the product API supports pagination
    When the first, subsequent and out-of-range page values are submitted
    Then the returned pagination behavior is checked against the API contract

  @API-05 @P1
  Scenario: Filter products using documented GET parameters
    Given supported filter parameters are available
    When GET /products is submitted with by_brand, by_category, is_rental, between, sort or page parameters
    Then returned products are checked against the supplied filters

  @API-05
  Scenario: Filter products using the QUERY operation
    Given a valid documented product filter request body is prepared
    When QUERY /products is submitted
    Then returned products match the supplied filter conditions

  @API-05 @negative
  Scenario: Submit invalid product filter parameters
    Given unsupported or invalid filter values are supplied
    When the product filtering operation is submitted
    Then the response is checked against the documented error contract

  @API-06 @P1
  Scenario: Search products using GET
    Given a non-empty search term is available
    When GET /products/search is submitted with the q parameter
    Then paginated matching search results are returned

  @API-06
  Scenario: Search products using QUERY
    Given a valid search term is supplied in the request body
    When QUERY /products/search is submitted
    Then the documented paginated search response is returned

  @API-06 @negative
  Scenario: Search products with empty or unmatched terms
    Given an empty or unmatched search term is supplied
    When the search operation is submitted
    Then the response follows the documented search behavior

  @API-07 @P1
  Scenario: Create a shopping cart
    Given a valid cart creation request is prepared
    When POST /carts is submitted
    Then a cart is created according to the documented response

  @API-07
  Scenario: Add a product to a shopping cart
    Given a valid cart identifier and product_id are available
    When POST /carts/{id} is submitted with product_id and quantity
    Then the cart contains the requested product and quantity

  @API-07
  Scenario: Retrieve shopping cart contents
    Given a cart with items exists
    When GET /carts/{cartId} is submitted
    Then the relevant cart information is returned

  @API-07
  Scenario: Update shopping cart quantity
    Given a cart contains a product
    When PUT /carts/{cartId}/product/quantity is submitted with a documented request body
    Then the cart quantity reflects the successful update

  @API-07
  Scenario: Remove a product from a shopping cart
    Given a cart contains a product
    When DELETE /carts/{cartId}/product/{productId} is submitted
    Then the selected product is removed from the cart

  @API-07
  Scenario: Delete a shopping cart
    Given a cart exists
    When DELETE /carts/{cartId} is submitted
    Then the cart deletion result matches the documented contract

  @API-07 @negative
  Scenario: Reject invalid cart and product identifiers
    Given an invalid cart or product identifier is supplied
    When a cart operation is submitted
    Then the API returns an appropriate unsuccessful response

  @API-08 @P2
  Scenario: Retrieve favourite records
    Given an authenticated customer has favourite records
    When GET /favorites is submitted
    Then the documented favourite records are returned

  @API-08
  Scenario: Create and retrieve a favourite
    Given an authenticated customer and valid product_id are available
    When POST /favorites and GET /favorites/{favoriteId} are submitted
    Then the created favourite can be retrieved

  @API-08
  Scenario: Delete a favourite
    Given a favourite record exists
    When DELETE /favorites/{favoriteId} is submitted
    Then the favourite is deleted according to the documented response

  @API-08 @negative
  Scenario: Reject unauthorized or invalid favourite requests
    Given an unauthenticated request or invalid favourite identifier is supplied
    When a favourite operation is submitted
    Then the API rejects the request according to its documented contract

  @API-09 @P1
  Scenario: Create a guest invoice
    Given all required billing fields, cart_id, payment_method and payment_details are supplied
    And guest_email, guest_first_name and guest_last_name are supplied
    When POST /invoices/guest is submitted
    Then the documented invoice response is returned

  @API-09 @negative
  Scenario: Reject incomplete guest invoice requests
    Given one or more required invoice or guest fields are missing or invalid
    When POST /invoices/guest is submitted
    Then invoice creation is rejected according to the API contract

  @API-10 @P1
  Scenario: Validate supported payment methods
    Given a supported payment method is selected
    When POST /payment/check is submitted with its corresponding details structure
    Then the response matches PaymentResponse

  @API-10 @boundary
  Scenario: Validate all documented payment method values
    Given the documented methods are bank-transfer, cash-on-delivery, credit-card, buy-now-pay-later and gift-card
    When each supported method is submitted with its corresponding payment details
    Then each response is checked against the API contract

  @API-10 @negative
  Scenario: Reject invalid payment requests
    Given an unsupported payment method or invalid payment details are supplied
    When POST /payment/check is submitted
    Then the API returns an appropriate unsuccessful response

  @API-11 @P1
  Scenario: Retrieve product details by valid identifier
    Given a valid product identifier exists
    When GET /products/{productId} is submitted
    Then the response matches the documented ProductResponse

  @API-11 @negative
  Scenario: Retrieve product details using invalid identifier
    Given an invalid or nonexistent product identifier is supplied
    When GET /products/{productId} is submitted
    Then the API returns the documented unsuccessful response

  @API-12 @P2
  Scenario: Create a product resource
    Given an authorized request contains valid documented product data
    When POST /products is submitted
    Then the created product response matches the documented schema

  @API-12
  Scenario: Update a product resource
    Given an authorized request targets an existing product
    When PUT /products/{productId} is submitted with valid data
    Then the product is updated according to the documented contract

  @API-12
  Scenario: Partially update a product resource
    Given an authorized request targets an existing product
    When PATCH /products/{productId} is submitted with valid partial data
    Then only the requested product fields are updated

  @API-12
  Scenario: Delete a product resource
    Given an authorized request targets an existing test product
    When DELETE /products/{productId} is submitted
    Then the deletion response matches the documented contract

  @API-12 @negative
  Scenario: Reject invalid or unauthorized product management
    Given invalid product data or insufficient authorization is supplied
    When a product management operation is submitted
    Then the operation is rejected according to the API contract
