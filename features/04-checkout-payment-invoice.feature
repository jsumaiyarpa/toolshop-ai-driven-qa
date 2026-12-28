@acceptance @ui
Feature: Checkout, billing, payment and invoice

  @FR-28 @P1
  Scenario: Display the checkout process
    Given a user has eligible cart contents
    When the user enters checkout
    Then available billing, payment and completion stages are displayed

  @FR-29 @P1
  Scenario: Submit valid billing information
    Given a user is on the billing stage of checkout
    When the user submits valid required billing information
    Then the billing information is accepted for the next applicable stage

  @FR-29 @negative
  Scenario: Reject incomplete billing information
    Given a user is on the billing stage of checkout
    When the user submits missing or invalid required billing fields
    Then the billing submission is not treated as successful

  @FR-30 @P1
  Scenario: Select an available payment method
    Given a user is on the payment stage
    When the user selects an available payment method
    Then the corresponding payment details structure is presented

  @FR-30 @boundary
  Scenario: Verify payment methods against the API contract
    Given the published API specification defines supported payment methods
    When the available UI payment methods are inspected
    Then the UI methods are compared with the documented supported values

  @FR-31 @P1
  Scenario: Submit valid payment information
    Given a user has selected a supported payment method
    When the user submits the required payment information
    Then the system returns or displays the appropriate payment response

  @FR-31 @negative
  Scenario: Reject invalid payment information
    Given a user has selected a supported payment method
    When the user submits invalid payment details
    Then the payment operation is not treated as successful

  @FR-32 @P1
  Scenario: Complete guest checkout
    Given a guest has eligible cart contents and required guest information
    When the guest submits valid billing and invoice information
    Then the documented guest invoice operation returns an appropriate response

  @FR-32 @negative
  Scenario: Reject incomplete guest invoice information
    Given a guest is submitting an invoice request
    When required guest or billing fields are missing or invalid
    Then invoice creation is not treated as successful

  @FR-33 @P1
  Scenario: Display successful checkout completion
    Given a checkout operation has completed successfully
    When the completion stage is displayed
    Then displayed transaction information is checked against the returned invoice data

  @FR-33 @negative
  Scenario: Do not display successful completion after failed checkout
    Given a checkout operation has failed
    When the application handles the failed transaction
    Then the failed operation is not presented as successful completion
