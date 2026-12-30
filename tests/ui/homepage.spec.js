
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

    // Wait for the exact name-sorting API request.
    const productsResponse = page.waitForResponse(response =>
      response.url().includes('/products') &&
      response.request().method() === 'QUERY' &&
      response.request().postData()?.includes('name,asc') &&
      response.status() === 200
    );

    await page.locator('[data-test="sort"]').selectOption('name,asc');

    const response = await productsResponse;
    const responseBody = await response.json();

    const expectedNames = responseBody.data.map(product =>
      product.name.trim()
    );

    const sortedNames = [...expectedNames].sort((a, b) =>
      a.localeCompare(b)
    );

    // Verify that the API returns products in ascending name order.
    expect(expectedNames).toEqual(sortedNames);

    // Verify that the UI reflects the API response.
    await expect.poll(async () => {
      const names = await page
        .locator('[data-test="product-name"]')
        .allTextContents();

      return names.map(name => name.trim());
    }).toEqual(expectedNames);
  });

  test('should sort products by price from low to high', async ({ page }) => {
    const home = new HomePage(page);

    // Wait for the initial products request.
    const initialProductsResponse = page.waitForResponse(response =>
      response.url().includes('/products') &&
      response.request().method() === 'QUERY' &&
      response.status() === 200
    );

    await home.goto();
    await initialProductsResponse;

    // Wait for the price ascending request.
    const productsResponse = page.waitForResponse(response =>
      response.url().includes('/products') &&
      response.request().method() === 'QUERY' &&
      response.status() === 200 &&
      response.request().postData()?.includes('price,asc')
    );

    await page.locator('[data-test="sort"]').selectOption('price,asc');

    const response = await productsResponse;
    const responseBody = await response.json();

    const expectedPrices = responseBody.data.map(product => product.price);

    // Verify API sorting.
    expect(expectedPrices).toEqual(
      [...expectedPrices].sort((a, b) => a - b)
    );

    // Verify UI reflects the API response.
    await expect.poll(async () => {
      return page.locator('[data-test="product-price"]').evaluateAll(
        elements => elements.map(el =>
          Number(el.textContent.replace(/[^0-9.]/g, ''))
        )
      );
    }).toEqual(expectedPrices);
  });
});
