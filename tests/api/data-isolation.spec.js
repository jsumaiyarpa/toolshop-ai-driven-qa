const { test, expect } = require('../../src/fixtures/auth.fixture');

const API_BASE_URL =
  process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

// Data Isolation Test: DI-001
test('DI-001: Customer tokens return only their own profile identity', async ({
  request,
  authenticatedApi,
  authenticatedAdminApi,
}) => {
  const stamp = Date.now();
  const secondCustomer = {
    first_name: 'QA',
    last_name: 'Isolation',
    email: `qa.isolation.${stamp}@example.com`,
    password: 'QaIsolation@123',
  };

  let secondCustomerId;

  try {
    // Customer A retrieves their own profile.
    const customerAResponse = await authenticatedApi.getCurrentCustomer();

    expect(customerAResponse.status()).toBe(200);

    const customerA = await customerAResponse.json();

    // Register Customer B.
    const registrationResponse = await request.post(
      `${API_BASE_URL}/users/register`,
      { data: secondCustomer }
    );

    expect(registrationResponse.status()).toBe(201);

    const registeredCustomer = await registrationResponse.json();
    secondCustomerId = registeredCustomer.id;

    expect(secondCustomerId).toBeTruthy();

    // Authenticate Customer B.
    const loginResponse = await request.post(
      `${API_BASE_URL}/users/login`,
      {
        data: {
          email: secondCustomer.email,
          password: secondCustomer.password,
        },
      }
    );

    expect(loginResponse.status()).toBe(200);

    const loginData = await loginResponse.json();
    expect(loginData.access_token).toBeTruthy();

    // Customer B retrieves their profile using their own token.
    const customerBResponse = await request.get(
      `${API_BASE_URL}/users/me`,
      {
        headers: {
          Authorization: `Bearer ${loginData.access_token}`,
        },
      }
    );

    expect(customerBResponse.status()).toBe(200);

    const customerB = await customerBResponse.json();

    // Verify that the two tokens resolve to different identities.
    expect(customerB.id).toBe(secondCustomerId);
    expect(customerB.email).toBe(secondCustomer.email);

    expect(customerA.id).not.toBe(customerB.id);
    expect(customerA.email).not.toBe(customerB.email);

    // Customer A's original token must still resolve to Customer A.
    const customerAAgainResponse =
      await authenticatedApi.getCurrentCustomer();

    expect(customerAAgainResponse.status()).toBe(200);

    const customerAAgain = await customerAAgainResponse.json();

    expect(customerAAgain.id).toBe(customerA.id);
    expect(customerAAgain.email).toBe(customerA.email);
  } finally {
    if (secondCustomerId) {
      const deleteResponse = await authenticatedAdminApi.delete(
        `/users/${secondCustomerId}`
      );

      expect(deleteResponse.status()).toBe(204);
    }
  }
});
