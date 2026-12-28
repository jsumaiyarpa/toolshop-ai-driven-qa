@acceptance @nonfunctional
Feature: Non-functional quality requirements

  @NFR-01 @P2 @performance @verify
  Scenario: Measure public page load performance
    Given the approved test environment and selected public pages are available
    When ten consecutive page-load measurements are collected for each selected page
    Then the measurements and environment conditions are recorded
    And the proposed 3-second target is evaluated only after approval
    # [VERIFY] Proposed threshold requires approval

  @NFR-02 @P2 @performance @verify
  Scenario: Measure critical API response times
    Given selected critical API endpoints are available
    When thirty sequential requests are measured for each endpoint
    Then average and percentile response times are recorded
    And the proposed 95-percent-within-2-seconds target is evaluated only after approval
    # [VERIFY] Proposed threshold requires approval

  @NFR-03 @P1 @reliability @verify
  Scenario: Repeat critical workflows and record failures
    Given critical P1 workflows are identified
    When the workflows are executed repeatedly
    Then unexpected errors, crashes and failed operations are recorded
    And failed operations are not reported as successful
    # [VERIFY] Three consecutive successful runs is a proposed target

  @NFR-04 @P1 @error-handling
  Scenario: Handle invalid and unsuccessful operations safely
    Given invalid input or an unauthorized operation is submitted
    When the application or API processes the request
    Then an appropriate error response is provided without unnecessary internal details

  @NFR-05 @P1 @security
  Scenario: Enforce authentication and authorization
    Given protected application and API resources exist
    When unauthenticated, customer and administrator access is tested separately
    Then each operation follows its verified access permissions

  @NFR-05 @negative @security
  Scenario: Reject unauthorized protected-resource requests
    Given a user does not have the required permission
    When the user requests a protected resource
    Then the request is not treated as successful

  @NFR-06 @P1 @security
  Scenario: Protect credentials and sensitive payment information
    Given authentication and payment workflows are tested
    When responses, logs, traces, reports and screenshots are inspected
    Then passwords, access tokens and sensitive payment details are not exposed

  @NFR-06 @security
  Scenario: Verify secure test credential handling
    Given test credentials are configured through environment variables or approved secrets
    When the repository and Git-tracked files are inspected
    Then credentials are not committed to Git

  @NFR-06 @security
  Scenario: Verify HTTPS usage
    Given the documented application and API URLs are configured
    When requests are made to those services
    Then HTTPS is used

  @NFR-07 @P1 @validation
  Scenario: Validate required fields and invalid formats
    Given application forms and API requests accept user-supplied input
    When required fields are omitted or invalid formats are submitted
    Then invalid data is not accepted as valid

  @NFR-07 @boundary
  Scenario: Validate documented input length boundaries
    Given fields have documented minimum or maximum lengths
    When values at and beyond those limits are submitted
    Then the documented field constraints are enforced

  @NFR-08 @P2 @usability
  Scenario: Verify navigation and form usability
    Given a user accesses critical customer workflows
    When navigation, form fields and primary actions are inspected
    Then controls have understandable labels or identifiers and errors are observable

  @NFR-09 @P2 @accessibility @verify
  Scenario: Run accessibility checks on critical pages
    Given selected critical pages are available
    When automated accessibility checks and accessible-name checks are performed
    Then violations, severity and relevant image alternative text are recorded
    # [VERIFY] Proposed zero critical or serious violations target requires approval

  @NFR-10 @P1 @compatibility
  Scenario: Verify critical P1 workflows across supported browsers
    Given Chromium, Firefox and WebKit are configured
    When critical P1 UI tests are executed in each browser
    Then browser-specific failures and rendering differences are recorded

  @NFR-11 @P2 @responsive
  Scenario: Verify desktop and mobile page layouts
    Given selected application pages are available
    When pages are inspected at 1366x768 and 390x844 viewports
    Then important controls remain visible and usable

  @NFR-11 @boundary @responsive
  Scenario: Detect responsive layout overflow and overlap
    Given selected pages are displayed at desktop and mobile viewport sizes
    When layout dimensions and interactive controls are inspected
    Then horizontal overflow and overlapping elements are recorded

  @NFR-12 @P1 @data-integrity
  Scenario: Verify cart and invoice data consistency
    Given a customer has products in a shopping cart
    When quantities are updated and checkout is completed
    Then cart quantities, calculated totals and invoice information are consistent

  @NFR-12 @negative @data-isolation
  Scenario: Prevent unintended cross-user data access
    Given two separate test users have independent shopping data
    When one user attempts to access or modify the other user's data
    Then unauthorized cross-user access or modification is prevented
