const { test, expect } = require('@playwright/test');

test('Guest user can complete checkout flow up to payment selection', async ({ page }) => {
  const email = `qa.guest.${Date.now()}@example.com`;
  const apiBase = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

  // 1. Open a valid live product
  const productsRes = await page.request.get(`${apiBase}/products?page=1`);
  let productId = '01MB3D5BXJ0E0EECVVPDQYAGHT';
  if (productsRes.ok()) {
    const productsJson = await productsRes.json();
    productId = (productsJson.data && productsJson.data[0] && productsJson.data[0].id) || productId;
  }
  await page.goto(`/product/${productId}`, { waitUntil: 'domcontentloaded' });

  // 2. Add product to cart
  await page.locator('[data-test="add-to-cart"]').click();

  // 3. Open checkout
  await page.locator('[data-test="nav-cart"]').click();
  await page.locator('[data-test="proceed-1"]').click();

  // 4. Continue as guest
  await page.getByRole('tab', { name: 'Continue as Guest' }).click();

  await page.locator('[data-test="guest-email"]').fill(email);
  await page.locator('[data-test="guest-first-name"]').fill('QA');
  await page.locator('[data-test="guest-last-name"]').fill('Guest');
  await page.locator('[data-test="guest-submit"]').click();

  await expect(
    page.locator('[data-test="proceed-2-guest"]')
  ).toBeVisible();

  await page.locator('[data-test="proceed-2-guest"]').click();

  // 5. Fill billing address
  await page.locator('[data-test="country"]').selectOption({
    label: 'Bangladesh'
  });

  await page.locator('[data-test="postal_code"]').fill('1212');
  await page.locator('[data-test="house_number"]').fill('12');
  await page.locator('[data-test="street"]').fill('Road 5');
  await page.locator('[data-test="city"]').fill('Dhaka');
  await page.locator('[data-test="state"]').fill('Dhaka');

  await expect(
    page.locator('[data-test="proceed-3"]')
  ).toBeEnabled();

  // 6. Proceed to payment
  await page.locator('[data-test="proceed-3"]').click();

  await expect(
    page.locator('[data-test="payment-method"]')
  ).toBeVisible();

  // 7. Select Cash on Delivery
  await page.locator('[data-test="payment-method"]').selectOption(
    'cash-on-delivery'
  );

  await expect(
    page.locator('[data-test="finish"]')
  ).toBeEnabled();

  // Intentionally do not submit payment.
});
