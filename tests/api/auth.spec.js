
const { test, expect } = require('@playwright/test');
const { test: authTest } = require('../../src/fixtures/auth.fixture');

const API_BASE_URL =
  process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

test('API-02: Customer login returns a valid token response', async ({ request }) => {
  const email = process.env.TEST_USERNAME;
  const password = process.env.TEST_PASSWORD;

  expect(email, 'TEST_USERNAME must be configured').toBeTruthy();
  expect(password, 'TEST_PASSWORD must be configured').toBeTruthy();

  const response = await request.post(`${API_BASE_URL}/users/login`, {
    data: { email, password },
  });

  expect(response.status()).toBe(200);

  const data = await response.json();

  expect(typeof data.access_token).toBe('string');
  expect(data.access_token.length).toBeGreaterThan(0);
  expect(data.token_type.toLowerCase()).toBe('bearer');
  expect(typeof data.expires_in).toBe('number');
});

authTest('API-03: Authenticated customer can retrieve their profile', async ({ authenticatedApi }) => {
  const response = await authenticatedApi.getCurrentCustomer();

  expect(response.status()).toBe(200);

  const customer = await response.json();

  expect(typeof customer.id).toBe('string');
  expect(typeof customer.email).toBe('string');
  expect(typeof customer.first_name).toBe('string');
  expect(typeof customer.last_name).toBe('string');

  if (customer.enabled !== undefined) {
    expect(typeof customer.enabled).toBe('boolean');
  }
});

test('API-03: Unauthenticated customer cannot retrieve their profile', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/users/me`);

  expect(response.status()).toBe(401);
});

test('API-02: Invalid customer credentials are rejected', async ({ request }) => {
  const response = await request.post(`${API_BASE_URL}/users/login`, {
    data: {
      email: 'invalid.qa.account@example.com',
      password: 'InvalidPassword123!',
    },
  });

  expect(response.status()).toBe(401);
});

const { test: registrationTest } = require('../../src/fixtures/auth.fixture');

// TC-025 | API-01 | P1
registrationTest('TC-025: Register a new customer through the API', async ({
  request,
  authenticatedAdminApi,
}) => {
  const email = `qa.registration.${Date.now()}@example.com`;

  const registrationData = {
    first_name: 'QA',
    last_name: 'Automation',
    email,
    password: 'QaAutomation@123',
  };

  let userId;

  try {
    const response = await request.post(
      `${API_BASE_URL}/users/register`,
      { data: registrationData }
    );

    expect(response.status()).toBe(201);

    const user = await response.json();

    expect(user.id).toBeTruthy();
    expect(user.email).toBe(email);
    expect(user.first_name).toBe('QA');
    expect(user.last_name).toBe('Automation');

    userId = user.id;
  } finally {
    if (userId) {
      const deleteResponse = await authenticatedAdminApi.delete(
        `/users/${userId}`
      );

      expect(deleteResponse.status()).toBe(204);
    }
  }
});

// TC-026 | API-01 | P1
test('TC-026: Reject registration with a missing first_name', async ({
  request,
}) => {
  const response = await request.post(
    `${API_BASE_URL}/users/register`,
    {
      data: {
        last_name: 'Automation',
        email: `qa.missing.${Date.now()}@example.com`,
        password: 'QaAutomation@123',
      },
    }
  );

  expect(response.status()).toBe(422);

  const errorBody = await response.text();
  expect(errorBody.length).toBeGreaterThan(0);
});

// TC-027 | API-01 | P1
authTest('TC-027: Reject registration with malformed email', async ({
  request,
  authenticatedAdminApi,
}) => {
  const invalidEmail = `invalid-${Date.now()}`;

  let createdUserId;

  try {
    const response = await request.post(
      `${API_BASE_URL}/users/register`,
      {
        data: {
          first_name: 'QA',
          last_name: 'Automation',
          email: invalidEmail,
          password: 'QaAutomation@123',
        },
      }
    );

    if (response.status() === 201) {
      const createdUser = await response.json();
      createdUserId = createdUser.id;
    }

    expect(response.status()).toBe(422);
  } finally {
    if (createdUserId) {
      const deleteResponse = await authenticatedAdminApi.delete(
        `/users/${createdUserId}`
      );

      expect([200, 204]).toContain(deleteResponse.status());
    }
  }
});
