@acceptance @ui
Feature: Home page, navigation and product catalogue

  @FR-01 @P1
  Scenario: Display the public home page
    Given a visitor opens the Toolshop application
    When the home page finishes loading
    Then the header, navigation, search area and product listing are displayed

  @FR-02 @P1
  Scenario: Navigate through available application sections
    Given a visitor is on the application
    When the visitor selects an available navigation option
    Then the corresponding page or section is displayed

  @FR-03 @P1
  Scenario: Search products from the home page
    Given a visitor is on the home page
    When the visitor enters a valid search term and submits it
    Then the resulting page displays products matching the search where available

  @FR-03 @negative
  Scenario: Submit an empty home page search
    Given a visitor is on the home page
    When the visitor submits the search without entering a term
    Then the application's empty-search behavior is observed and recorded

  @FR-03 @negative
  Scenario: Search for an unmatched product
    Given a visitor is on the home page
    When the visitor searches for a term with no matching products
    Then the application handles the no-match result appropriately

  @FR-04 @P1
  Scenario: Display the product catalogue
    Given a visitor opens the product catalogue
    When the catalogue loads
    Then visible product cards display their available image, name and price

  @FR-04
  Scenario: Open a product from the catalogue
    Given the product catalogue contains a visible product
    When the visitor selects that product
    Then its corresponding product details page opens

  @FR-05 @P1
  Scenario: Search products in the catalogue
    Given a visitor is viewing the product catalogue
    When the visitor submits a valid product search term
    Then matching products are displayed

  @FR-05 @negative
  Scenario: Search the catalogue without a matching product
    Given a visitor is viewing the product catalogue
    When the visitor submits an unmatched search term
    Then the no-match behavior is displayed or handled by the application

  @FR-06 @P2
  Scenario: Filter catalogue products
    Given a visitor is viewing the product catalogue
    When the visitor applies an available filter
    Then the displayed products are checked against the selected filter

  @FR-06 @boundary
  Scenario: Apply product filter boundary values
    Given a visitor is viewing the product catalogue
    When the visitor applies available filter boundary values
    Then the returned products are checked against the documented filter conditions

  @FR-07 @P2
  Scenario: Sort catalogue products
    Given a visitor is viewing the product catalogue
    When the visitor selects an available sorting option
    Then the product order matches the selected sorting direction

  @FR-07 @boundary
  Scenario: Verify sorting in both directions
    Given the catalogue contains multiple products
    When the visitor selects each available ascending and descending option
    Then the resulting order is checked against the selected option
