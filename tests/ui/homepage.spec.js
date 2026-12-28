const { test, expect } = require('@playwright/test');

test('homepage should load successfully', async ({ page }) => {
  const response = await page.goto('/');

  expect(response).not.toBeNull();
  expect(response.status()).toBeLessThan(400);
  await expect(page).toHaveURL(/practicesoftwaretesting\.com/);
});
