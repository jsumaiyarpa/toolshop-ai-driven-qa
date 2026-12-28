const { test, expect } = require('@playwright/test');

test('GET /brands should return a valid list of brands', async ({ request }) => {
  const response = await request.get('https://api.practicesoftwaretesting.com/brands');

  expect(response.status()).toBe(200);

  const brands = await response.json();

  expect(Array.isArray(brands)).toBe(true);

  for (const brand of brands) {
    expect(typeof brand.id).toBe('string');
    expect(typeof brand.name).toBe('string');
    expect(typeof brand.slug).toBe('string');
  }
});
