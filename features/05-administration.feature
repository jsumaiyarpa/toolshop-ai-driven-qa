@acceptance @ui
Feature: Administrative functions

  @FR-34 @P1
  Scenario: Authenticate an administrator
    Given an administrator opens the admin login interface
    When valid administrator credentials are submitted
    Then access to the administrative area is permitted

  @FR-34 @negative
  Scenario: Reject invalid administrator credentials
    Given an administrator login interface is displayed
    When invalid credentials are submitted
    Then administrative access is denied

  @FR-35 @P1
  Scenario: Access the admin dashboard
    Given an administrator is authenticated
    When the administrator opens the dashboard
    Then available administrative sections are displayed

  @FR-35 @negative
  Scenario: Prevent unauthorized dashboard access
    Given a visitor is not authenticated as an administrator
    When the visitor attempts to access the admin dashboard
    Then unauthorized access is denied

  @FR-36 @P1
  Scenario: Access administrative product management
    Given an administrator is authenticated
    When the administrator opens product management
    Then available product records and management actions are displayed

  @FR-36 @negative
  Scenario: Verify product management operation restrictions
    Given an administrator attempts an unsupported or invalid product operation
    When the operation is submitted
    Then the application returns an appropriate unsuccessful result

  @FR-37 @P1
  Scenario: Access administrative order management
    Given an administrator is authenticated
    When the administrator opens order management
    Then available orders and supported filtering or management actions are displayed

  @FR-37 @negative
  Scenario: Reject an invalid order management operation
    Given an administrator is viewing order management
    When an invalid or unsupported operation is submitted
    Then the operation is not treated as successful

  @FR-38 @P1
  Scenario: Access administrative user management
    Given an administrator is authenticated
    When the administrator opens user management
    Then available user records and supported actions are displayed

  @FR-38 @negative
  Scenario: Prevent unauthorized user management
    Given a customer or guest is not an administrator
    When that user attempts to access administrative user management
    Then access is denied

  @FR-39 @P2
  Scenario: Verify administrator shopping and checkout activities
    Given an administrator is authenticated
    When the administrator accesses permitted shopping and checkout pages
    Then available cart, billing and completion behavior is recorded separately from customer and guest behavior
