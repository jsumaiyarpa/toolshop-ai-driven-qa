Feature: Toolshop Core Journeys

  @FR-AUTH-02 @P1
  Scenario: Registered user logs in with valid credentials
    Given the user is on the login page
    When the user submits valid credentials from environment config
    Then the user is authenticated and redirected to their account

  @FR-AUTH-02 @P1 @negative
  Scenario: Login fails with invalid password
    Given the user is on the login page
    When the user submits a valid email and an invalid password
    Then an authentication error message is displayed

  @FR-CAT-01 @P1
  Scenario: Catalog lists products with valid schema
    Given the catalog API is available
    When a client requests products with pagination parameters
    Then the response returns 200 with product items

  @FR-CART-02 @P1 @boundary
  Scenario: Adding product with minimum valid quantity updates cart
    Given an active cart exists
    When a product is added with quantity 1
    Then the cart reflects quantity 1 and matching subtotal

  @FR-CHK-01 @P1 @isolation
  Scenario: User cannot access another user's invoice details
    Given user A is authenticated
    When user A requests an invoice belonging to user B
    Then access is denied