const { test, expect } = require('@playwright/test');
const { HomePage } = require('../../src/pages/homePage');

test.describe('Homepage UI Tests', () => {
  test('should load homepage successfully', async ({ page }) => {
    const home = new HomePage(page);
    const response = await home.goto();

    expect(response.status()).toBeLessThan(400);
    await expect(page).toHaveURL('/');
    await expect(home.heading).toBeVisible();
  });

  test('should display main navigation links', async ({ page }) => {
    const home = new HomePage(page);

    await home.goto();

    await expect(home.homeLink).toBeVisible();
    await expect(home.contactLink).toBeVisible();
    await expect(home.signInLink).toBeVisible();
  });

  test('should display available products', async ({ page }) => {
    const home = new HomePage(page);

    await home.goto();

    const count = await home.getProductCount();

    expect(count).toBeGreaterThan(0);
  });

  test('should sort products by name in ascending order', async ({ page }) => {
    const home = new HomePage(page);

    await home.goto();
    await page.locator('[data-test="sort"]').selectOption('name,asc');

    const productNames = await page.locator('[data-test="product-name"]').allTextContents();
    const actualNames = productNames.map(name => name.trim());
    const sortedNames = [...actualNames].sort((a, b) => a.localeCompare(b));

    expect(actualNames).toEqual(sortedNames);
  });

  test('should sort products by price from low to high', async ({ page }) => {
    const initialProductsResponse = page.waitForResponse(response =>
      response.url().includes('/products') &&
      response.request().method() === 'QUERY' &&
      response.status() === 200
    );

    const home = new HomePage(page);
    await home.goto();

    await initialProductsResponse;

    const productsResponse = page.waitForResponse(response =>
      response.url().includes('/products') &&
      response.request().method() === 'QUERY' &&
      response.request().postData()?.includes('"sort":"price,asc"') &&
      response.status() === 200
    );

    await page.locator('[data-test="sort"]').selectOption('price,asc');

    const response = await productsResponse;
    const responseBody = await response.json();

    const expectedPrices = responseBody.data.map(product => product.price);

    // Verify API returns ascending prices
    expect(expectedPrices).toEqual(
      [...expectedPrices].sort((a, b) => a - b)
    );

    // Verify UI displays the API response correctly
    await expect.poll(async () => {
      return page.locator('[data-test="product-price"]').evaluateAll(
        elements => elements.map(el =>
          Number(el.textContent.replace(/[^0-9.]/g, ''))
        )
      );
    }).toEqual(expectedPrices);
  });
});
