@acceptance @ui
Feature: Product details, shopping cart and favourites

  @FR-08 @P1
  Scenario: Add a catalogue product to the cart
    Given a visitor views a product with an available add-to-cart action
    When the visitor activates the add-to-cart action
    Then an appropriate response is displayed and a successful item appears in the cart

  @FR-08 @negative
  Scenario: Verify cart behavior for unsupported guest or customer actions
    Given a visitor or customer attempts an add-to-cart action
    When the application applies its access restrictions
    Then the observed behavior is checked against the verified application rules

  @FR-09 @P2
  Scenario: Add a product to favourites
    Given a user views a product with an available favourite action
    When the user activates the favourite action
    Then the system response and resulting favourites list are checked

  @FR-09 @negative
  Scenario: Observe guest favourite behavior
    Given a guest user views a product
    When the guest activates the favourite action
    Then the observed authentication requirement and response are recorded

  @FR-10 @P1
  Scenario: Display selected product details
    Given a visitor selects a product from the catalogue
    When the product details page opens
    Then its available image, name, price, description, category and brand are displayed correctly

  @FR-11 @P1
  Scenario: View shopping cart contents
    Given a user has products in the shopping cart
    When the user opens the cart
    Then product information, quantities, prices and applicable totals are displayed

  @FR-11 @negative
  Scenario: View an empty shopping cart
    Given a user has no products in the shopping cart
    When the user opens the cart
    Then the empty cart is handled appropriately

  @FR-12 @P1
  Scenario: Update cart item quantity
    Given a cart contains a product
    When the user changes its quantity to a valid supported value
    Then the updated quantity and applicable totals are reflected in the cart

  @FR-12 @negative
  Scenario: Reject invalid cart quantities
    Given a cart contains a product
    When the user submits zero, negative or non-numeric quantity values where supported
    Then invalid updates are not treated as successful operations

  @FR-12 @boundary
  Scenario: Verify minimum and maximum cart quantity
    Given a cart contains a product
    When the user submits the documented minimum and maximum supported quantities
    Then the accepted quantity range is enforced
    # [VERIFY] Exact quantity limits: OQ-04

  @FR-13 @P1
  Scenario: Remove a product from the cart
    Given a cart contains a product
    When the user removes that product
    Then the product is absent and applicable cart totals are recalculated

  @FR-14 @P2
  Scenario: Continue shopping from the cart
    Given a user is viewing the shopping cart
    When the user activates continue shopping
    Then the relevant shopping page opens and existing cart contents are preserved

  @FR-15 @P1
  Scenario: Proceed from cart to checkout
    Given a user has eligible products in the cart
    When the user activates checkout
    Then the checkout process opens with the applicable cart contents

  @FR-15 @negative
  Scenario: Attempt checkout with an empty cart
    Given a user's cart is empty
    When the user attempts to proceed to checkout
    Then the application's empty-cart checkout restriction is enforced

  @FR-26 @P2
  Scenario: View saved favourite products
    Given an authenticated customer has saved favourite products
    When the customer opens the favourites section
    Then the saved products belonging to that customer are displayed

  @FR-26 @negative
  Scenario: View an empty favourites list
    Given an authenticated customer has no saved favourites
    When the customer opens the favourites section
    Then the empty favourites state is handled appropriately

  @FR-27 @P2
  Scenario: Remove a product from favourites
    Given an authenticated customer has a saved favourite product
    When the customer removes that product
    Then the removed product no longer appears in the favourites list

  @FR-40 @P2
  Scenario: Display product availability information
    Given a product has availability information in its product data
    When a visitor views the product
    Then the displayed availability is consistent with the available product information

  @FR-40 @boundary
  Scenario: Handle available and unavailable product states
    Given products have different availability states
    When a visitor views their details
    Then each displayed state is checked against the corresponding product data

  @FR-41 @P2
  Scenario: Display product category and brand
    Given a visitor opens product details
    When category and brand information is available
    Then the displayed information corresponds to the selected product

  @FR-41 @negative
  Scenario: Handle missing category or brand information
    Given a product has missing or unavailable category or brand data
    When a visitor opens its details
    Then the missing information is handled appropriately
 
  @FR-42 @P1
  Scenario: Verify cart and checkout data consistency
    Given a customer has products with known quantities in the cart
    When the customer updates quantities and proceeds through checkout
    Then cart contents and quantities match the checkout data
    And displayed totals are consistent with the applicable product prices and quantities

