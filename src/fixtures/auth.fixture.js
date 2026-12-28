const { test: base, expect } = require('@playwright/test');
const { ApiClient } = require('../api/apiClient');

const API_BASE_URL =
  process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

async function createAuthenticatedClient(playwright, email, password, role) {
  if (!email || !password) {
    throw new Error(`${role} username and password must be configured in .env`);
  }

  const request = await playwright.request.newContext();

  try {
    const unauthenticatedClient = new ApiClient(request, API_BASE_URL);
    const loginResponse = await unauthenticatedClient.login(email, password);

    if (!loginResponse.ok()) {
      throw new Error(`${role} authentication failed with status ${loginResponse.status()}`);
    }

    const loginData = await loginResponse.json();

    if (!loginData.access_token) {
      throw new Error(`${role} login response did not contain an access token`);
    }

    return { request, client: new ApiClient(request, API_BASE_URL, loginData.access_token) };
  } catch (error) {
    await request.dispose();
    throw error;
  }
}

const test = base.extend({
  authenticatedApi: async ({ playwright }, use) => {
    const { request, client } = await createAuthenticatedClient(
      playwright,
      process.env.TEST_USERNAME,
      process.env.TEST_PASSWORD,
      'Customer'
    );

    try {
      await use(client);
    } finally {
      await request.dispose();
    }
  },

  authenticatedAdminApi: async ({ playwright }, use) => {
    const { request, client } = await createAuthenticatedClient(
      playwright,
      process.env.ADMIN_USERNAME,
      process.env.ADMIN_PASSWORD,
      'Admin'
    );

    try {
      await use(client);
    } finally {
      await request.dispose();
    }
  },
});

module.exports = { test, expect };
