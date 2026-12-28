const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/homePage');

test('homepage should load successfully', async ({ page }) => {
  const homePage = new HomePage(page);

  const response = await homePage.goto();

  expect(response).not.toBeNull();
  expect(response.status()).toBeLessThan(400);
  await expect(page).toHaveURL(/practicesoftwaretesting\.com/);
  await expect(homePage.heading).toBeVisible();
});

test('homepage should display main navigation links', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();

  await expect(homePage.homeLink).toBeVisible();
  await expect(homePage.contactLink).toBeVisible();
  await expect(homePage.signInLink).toBeVisible();
});

test('homepage should display product listings', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.goto();

  expect(await homePage.getProductCount()).toBeGreaterThan(0);
});
