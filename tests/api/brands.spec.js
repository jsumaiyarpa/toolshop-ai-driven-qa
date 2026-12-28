
const { test, expect } = require('@playwright/test');

const API_BASE_URL =
  process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

test('GET /brands should return a valid list of brands', async ({ request }) => {
  const response = await request.get(`${API_BASE_URL}/brands`);

  expect(response.status()).toBe(200);

  const brands = await response.json();

  expect(Array.isArray(brands)).toBe(true);
  expect(brands.length).toBeGreaterThan(0);

  for (const brand of brands) {
    expect(typeof brand.id).toBe('string');
    expect(typeof brand.name).toBe('string');
    expect(typeof brand.slug).toBe('string');
  }
});
