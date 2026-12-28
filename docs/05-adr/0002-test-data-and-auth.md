# ADR-002: Test Data and Authentication Strategy

- **Status:** Accepted
- **Date:** 2026-12-28
- **Decision area:** Test data management and authentication

## 1. Context

The Toolshop application supports guest and authenticated user workflows. QA activities require controlled test data and appropriate authentication handling to verify these workflows safely.

The test environment must avoid exposing credentials, modifying unrelated user information, or leaving unnecessary test records behind.

The application and API are accessed through:

- Web application: https://practicesoftwaretesting.com/
- API: https://api.practicesoftwaretesting.com

Browser observations also indicate that the guest request to `/users/me` returns HTTP 401 Unauthorized. This behavior should be considered when validating guest and authenticated access.

## 2. Decision

Adopt an isolated test-data strategy and environment-based credential management.

### 2.1 Test data management

- Use dedicated test accounts for authenticated test scenarios.
- Use guest sessions for guest-access scenarios.
- Create uniquely identifiable test records where test data creation is supported.
- Avoid using real customer information.
- Ensure tests do not modify unrelated users' data.
- Clean up test-created records when supported and safe.
- Do not assume that test data exists unless the test setup verifies it.

### 2.2 Authentication management

- Store local test credentials in environment variables.
- Use a local `.env` file for development and exclude it from Git.
- Use GitHub Actions Secrets or equivalent protected CI secrets for automated execution.
- Never hardcode passwords, access tokens, or other secrets in test scripts.
- Never include credentials or tokens in screenshots, logs, traces, or reports.
- Verify both guest and authenticated access behavior.

### 2.3 Test isolation

- Use separate browser contexts for independent user sessions.
- Avoid sharing authentication state between unrelated tests.
- Keep test setup and cleanup predictable.
- Ensure one test does not depend on another test's execution order.
- Use dedicated test accounts rather than personal accounts.

## 3. Alternatives Considered

### Alternative 1: Hardcoded credentials

Store usernames and passwords directly in test scripts.

**Reason for rejection:** Credentials could be exposed through source code, Git history, or shared test artifacts.

### Alternative 2: Shared personal account

Use one personal account for all authenticated testing.

**Reason for rejection:** Tests could interfere with personal data and become dependent on changing account state.

### Alternative 3: Environment-based credentials and isolated test accounts

Use environment variables locally, protected CI secrets, and dedicated test accounts.

**Reason for selection:** This approach reduces credential exposure and improves test isolation and repeatability.

## 4. Rationale

The selected strategy:
1. Protects authentication credentials from source-code exposure.
2. Separates test data from personal or unrelated user data.
3. Supports both local and CI execution.
4. Reduces test dependencies and unintended data modification.
5. Makes test setup and cleanup more predictable.

## 5. Consequences

### Positive consequences
- Reduced risk of credential exposure.
- More reliable and repeatable test execution.
- Better separation between guest and authenticated scenarios.
- Lower risk of unintended changes to unrelated user records.

### Trade-offs
- Test credentials must be configured before authenticated tests run.
- Dedicated test accounts require maintenance.
- Some test-created records may require manual cleanup if the application does not provide safe deletion operations.
- Authentication behavior may differ between guest and authenticated sessions and must be tested separately.

## 6. Security and Operational Guidelines

- Add `.env` to `.gitignore`.
- Maintain a `.env.example` containing variable names only, without real credentials.
- Never commit real credentials or access tokens.
- Use protected CI secrets for automated workflows.
- Do not print sensitive environment variables.
- Do not expose authentication headers or tokens in evidence.
- Only clean up records created by the test execution.
- Do not perform destructive tests against unrelated or production user data.
