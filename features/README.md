# Toolshop Acceptance Test Scenarios

## Purpose
Gherkin acceptance scenarios for the approved Toolshop SRS v1.1.

## Files
- `01-home-navigation-catalogue.feature` — FR-01 to FR-07
- `02-product-cart-favourites.feature` — FR-08 to FR-15, FR-26, FR-27, FR-40, FR-41
- `03-registration-authentication-profile.feature` — FR-16 to FR-25
- `04-checkout-payment-invoice.feature` — FR-28 to FR-33
- `05-administration.feature` — FR-34 to FR-39
- `06-api-contracts.feature` — API-01 to API-12
- `07-non-functional.feature` — NFR-01 to NFR-12

## Traceability
Every scenario includes its SRS requirement ID as a Gherkin tag.
All 42 FR, 12 API and 12 NFR identifiers are represented.

## Scenario design
Scenarios include positive, negative, boundary, validation, security,
error-handling, performance, accessibility, compatibility and data-integrity checks.

## Verification notes
- `@verify` identifies proposed or unapproved acceptance thresholds.
- `[VERIFY]` comments identify behavior that requires live application,
  OpenAPI or stakeholder confirmation.
- OQ-02 and OQ-04 remain unresolved for exact field and quantity limits.
- Role permissions and guest behavior must be verified before treating
  related scenarios as confirmed application behavior.
- Performance and accessibility thresholds are proposed targets, not
  verified service guarantees.

## Execution
These are B2 acceptance specifications. They are not automated test results.
Automation and execution configuration will be handled in the later automation tasks.
