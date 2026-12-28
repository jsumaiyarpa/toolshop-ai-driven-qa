@acceptance @ui
Feature: Customer registration, authentication and profile

  @FR-16 @P1
  Scenario: Display customer registration form
    Given a visitor opens the registration page
    When the registration form loads
    Then available fields and the submission action are displayed

  @FR-17 @P1
  Scenario: Register a new customer
    Given a visitor provides valid unique registration information
    When the visitor submits the registration form
    Then the application returns or displays the appropriate registration result

  @FR-17 @negative
  Scenario: Reject duplicate customer registration
    Given a customer account already exists for an email address
    When a visitor submits registration using that email address
    Then duplicate registration is not treated as successful

  @FR-18 @P1
  Scenario: Validate required registration fields
    Given a visitor opens the registration form
    When the visitor submits the form with required fields missing
    Then the missing required fields are rejected

  @FR-18 @negative
  Scenario: Validate registration email and password
    Given a visitor opens the registration form
    When the visitor submits invalid email or password data
    Then the application returns an appropriate validation response

  @FR-18 @boundary
  Scenario: Validate registration field length boundaries
    Given the registration form has documented field length restrictions
    When the visitor submits values at and beyond those boundaries
    Then the documented field constraints are enforced
    # [VERIFY] Exact UI field limits: OQ-02

  @FR-19 @P1
  Scenario: Display customer login form
    Given a visitor opens the login page
    When the page loads
    Then email, password and available password recovery controls are displayed

  @FR-20 @P1
  Scenario: Authenticate with valid customer credentials
    Given a registered customer has valid credentials
    When the customer submits the correct email and password
    Then the application authenticates the customer successfully

  @FR-20 @negative
  Scenario: Reject invalid customer credentials
    Given a visitor is on the login page
    When the visitor submits invalid credentials
    Then authentication is not successful

  @FR-21 @P1
  Scenario: Log out an authenticated customer
    Given a customer is authenticated
    When the customer activates logout
    Then the session is ended and protected customer information is no longer accessible

  @FR-21 @negative
  Scenario: Attempt protected access after logout
    Given a customer has logged out
    When the customer attempts to access protected profile information
    Then the application enforces the unauthenticated access rules

  @FR-22 @P2
  Scenario: Access password recovery
    Given a visitor is on the login page
    When the visitor opens the available password recovery interface
    Then the recovery form is displayed where supported

  @FR-22 @negative
  Scenario: Submit invalid password recovery information
    Given a visitor opens the password recovery interface
    When the visitor submits invalid recovery information
    Then the system response is recorded and handled appropriately

  @FR-23 @P1
  Scenario: Access authenticated customer profile
    Given a customer is authenticated
    When the customer opens the profile page
    Then the available profile information matches the authenticated account

  @FR-23 @negative
  Scenario: Prevent unauthorized profile access
    Given a visitor is not authenticated
    When the visitor attempts to access protected profile information
    Then unauthorized access is denied

  @FR-24 @P2
  Scenario: Update editable customer profile information
    Given a customer is authenticated and has editable profile fields
    When the customer submits valid profile changes
    Then the update result is displayed and saved information is verified

  @FR-25 @P2
  Scenario: Validate customer profile updates
    Given a customer is editing profile information
    When the customer submits invalid formats or documented out-of-range values
    Then the application returns appropriate validation responses
