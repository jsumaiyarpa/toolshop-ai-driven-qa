# Prompt: B3 Test Case Generation

Act as a Senior Software Test Engineer.

## Inputs
- Approved SRS: docs/01-srs.md
- Acceptance scenarios: features/*.feature
- OpenAPI evidence: docs/evidence/openapi.json
- Existing draft: docs/test-cases/test-cases.md

## Objective
Generate at least 80 detailed, independently executable test cases for Toolshop.

## Required fields for every test case
1. Test Case ID
2. SRS ID
3. Test Title
4. Preconditions
5. Test Steps
6. Test Data
7. Expected Result
8. Priority
9. Test Type

## Test design techniques
Use all four techniques and identify the technique in Test Type:

- Equivalence Partitioning (EP): valid and invalid input classes.
- Boundary Value Analysis (BVA): values below, at and above documented limits.
- Decision Table Testing: combinations of conditions and expected outcomes.
- State Transition Testing: valid and invalid transitions between application states.

## Coverage
Include:
- Positive and negative cases.
- Required-field and format validation.
- Boundary and error handling.
- Authentication and authorization.
- API contract and response validation.
- Cart, favourites, checkout and data consistency.
- Applicable security and non-functional requirements.

## Rules
- Every case must reference an existing SRS ID.
- Use the B2 scenarios as a source, but do not merely copy them.
- Expected results must be specific and verifiable.
- Include realistic test data without using real credentials or sensitive data.
- Do not invent endpoints, field names, exact limits, messages or permissions.
- Use [VERIFY] when behavior or limits are unresolved in the SRS.
- Do not assume that a proposed NFR threshold is approved.
- Avoid duplicate cases.
- Keep every test case independently executable.
- Do not claim that any test has been executed.
- Do not mark cases Pass or Fail.

## Output
Generate a CSV for docs/10-test-cases.csv.
Use the nine required fields above as CSV columns.
Quote fields containing commas, quotation marks or line breaks.
Ensure the CSV has at least 80 data rows, excluding the header.

Before finalizing, verify:
- Total test case count.
- All SRS IDs are valid.
- All four test design techniques are represented.
- No duplicate test case IDs.
- No unsupported expected results.
