Feature: Toolshop Core Journeys

  @FR-20 @P1
  Scenario: Registered user logs in with valid credentials
    Given the user is on the login page
    When the user submits valid credentials from environment config
    Then the user is authenticated and redirected to their account

  @FR-20 @P1
  Scenario: Login fails with invalid password
    Given the user is on the login page
    When the user submits a valid email and an invalid password
    Then an authentication error message is displayed

  @FR-20 @P1
  Scenario: Login fails with an unregistered email
    Given the user is on the login page
    When the user submits an unregistered email and a password
    Then authentication is rejected

  @FR-20 @P1
  Scenario: Login rejects empty credentials
    Given the user is on the login page
    When the user submits the login form without credentials
    Then the required credential validation is displayed

  @FR-23 @P1
  Scenario: Authenticated user retrieves their profile
    Given the user is authenticated
    When the user requests their own profile
    Then the profile response contains the authenticated user's data

  @NFR-05 @P1
  Scenario: Unauthenticated user cannot retrieve a protected profile
    Given the user has no authentication token
    When the user requests the protected profile endpoint
    Then the API returns 401 Unauthorized

  @FR-17 @P1
  Scenario: Customer registers with valid information
    Given the customer is on the registration page
    When the customer submits valid registration information
    Then the account is created successfully

  @FR-18 @P1
  Scenario: Registration rejects missing first name
    Given the customer is on the registration page
    When the customer submits registration data without a first name
    Then the API returns a validation error

  @FR-18 @P1
  Scenario: Registration validates email format
    Given the customer is on the registration page
    When the customer submits a malformed email address
    Then the registration request is rejected with a validation error

  @FR-04 @P1
  Scenario: Catalog lists products with valid schema
    Given the catalog API is available
    When a client requests products with pagination parameters
    Then the response returns 200 with product items

  @FR-10 @P1
  Scenario: Customer opens a product details page
    Given a product exists in the catalog
    When the customer opens the product details page
    Then the product information is displayed

  @API-11 @P1
  Scenario: Requesting a nonexistent product returns not found
    Given a product identifier does not exist
    When a client requests that product
    Then the API returns 404 Not Found

  @FR-05 @P1
  Scenario: Customer searches for an existing product
    Given products are available in the catalog
    When the customer searches using an existing product name
    Then matching products are returned

  @FR-06 @P2
  Scenario: Customer filters products by brand
    Given products from multiple brands are available
    When the customer applies a brand filter
    Then only matching products are returned

  @FR-06 @P2
  Scenario: Customer filters products by category
    Given products from multiple categories are available
    When the customer applies a category filter
    Then only matching products are returned

  @FR-41 @P2
  Scenario: Customer views the category tree
    Given product categories are available
    When a client requests the category tree
    Then the response contains category and subcategory information

  @FR-41 @P2
  Scenario: Customer searches for a category
    Given a category exists
    When a client searches using its category name
    Then the matching category is returned

  @FR-41 @P2
  Scenario: Customer searches for a brand
    Given a brand exists
    When a client searches using its brand name
    Then the matching brand is returned

  @FR-10 @P1
  Scenario: Customer views related products
    Given a product with related products exists
    When a client requests its related products
    Then the response contains related product information

  @FR-10 @P1
  Scenario: Customer views product specifications
    Given a product with specifications exists
    When a client requests the product specifications
    Then the response contains specification information

  @FR-10 @P1
  Scenario: Customer views product specification names
    Given product specification definitions exist
    When a client requests specification names
    Then the response contains the available specification definitions

  @FR-10 @P1
  Scenario: Client retrieves product images
    Given product images are available
    When a client requests the images endpoint
    Then the response contains image records

  @FR-08 @P1
  Scenario: Adding product with minimum valid quantity updates cart
    Given an active cart exists
    When a product is added with quantity 1
    Then the cart reflects quantity 1 and matching subtotal

  @FR-12 @P1
  Scenario: Customer cannot add a product with invalid quantity
    Given an active cart exists
    When the customer submits an invalid product quantity
    Then the cart request is rejected

  @FR-11 @P1
  Scenario: Customer retrieves their active cart
    Given the customer has an active cart
    When the customer requests their cart
    Then the cart contents are returned

  @FR-12 @P1
  Scenario: Customer updates cart item quantity
    Given the cart contains a product
    When the customer updates the product quantity
    Then the cart reflects the updated quantity

  @FR-13 @P1
  Scenario: Customer removes a product from the cart
    Given the cart contains a product
    When the customer removes that product
    Then the product is no longer present in the cart

  @FR-15 @P1
  Scenario: Customer completes checkout with valid cart data
    Given the customer has a cart containing valid products
    When the customer submits valid checkout information
    Then the checkout request is processed successfully

  @NFR-05 @P1
  Scenario: Customer cannot access another user's invoice
    Given user A is authenticated
    When user A requests an invoice belonging to user B
    Then access is denied

  @NFR-05 @P1
  Scenario: Customer can access their own invoice
    Given user A is authenticated and owns an invoice
    When user A requests that invoice
    Then the invoice is returned to user A

  @NFR-05 @P1
  Scenario: Unauthenticated user cannot access invoices
    Given the client has no authentication token
    When the client requests the invoices endpoint
    Then access is denied

  @NFR-05 @P1
  Scenario: Customer searches their invoices
    Given the customer is authenticated and has invoices
    When the customer searches their invoices
    Then only authorized invoice records are returned

  @FR-09 @P2
  Scenario: Customer adds a product to favorites
    Given the customer is authenticated
    And a product exists in the catalog
    When the customer adds the product to favorites
    Then the product appears in their favorites

  @FR-26 @P2
  Scenario: Customer retrieves their favorites
    Given the customer has favorite products
    When the customer requests their favorites
    Then their favorite products are returned

  @FR-27 @P2
  Scenario: Customer removes a product from favorites
    Given the customer has a product in favorites
    When the customer removes that product
    Then the product is removed from their favorites

  @API-13 @P2
  Scenario: Postcode lookup rejects a missing country parameter
    Given the postcode lookup endpoint is available
    When a client submits a lookup without the country parameter
    Then the documented validation error response is returned

  @API-13 @P2
  Scenario: Postcode lookup rejects a missing postcode parameter
    Given the postcode lookup endpoint is available
    When a client submits a lookup without the postcode parameter
    Then the documented validation error response is returned

  @API-13 @P2
  Scenario: Postcode lookup validates maximum country length
    Given the postcode lookup endpoint is available
    When a client submits a country value longer than 40 characters
    Then the documented validation error response is returned

  @API-13 @P2
  Scenario: Postcode lookup validates maximum postcode length
    Given the postcode lookup endpoint is available
    When a client submits a postcode value longer than 10 characters
    Then the documented validation error response is returned

  @API-13 @P2
  Scenario: Postcode lookup returns address details for valid input
    Given a valid country and postcode combination exists
    When a client submits the postcode lookup request
    Then the response contains the documented address fields

