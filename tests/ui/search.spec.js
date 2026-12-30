const { test, expect } = require('@playwright/test');

async function openHomeAfterProductsLoad(page) {
  const initialProducts = page.waitForResponse(response =>
    response.url().includes('/products') &&
    response.request().method() === 'QUERY' &&
    !response.request().postData()?.includes('"q"') &&
    response.status() === 200
  );

  await page.goto('/');
  await initialProducts;

  await expect(page.locator('[data-test="product-name"]').first())
    .toBeVisible();
}

test.describe('Product Search UI Tests', () => {
  test('UI-019: Search products using a matching keyword', async ({ page }) => {
    await openHomeAfterProductsLoad(page);

    const searchResponse = page.waitForResponse(response =>
      response.url().includes('/products') &&
      response.request().method() === 'QUERY' &&
      response.request().postData()?.includes('"q":"hammer"') &&
      response.status() === 200
    );

    await page.locator('[data-test="search-query"]').fill('hammer');
    await page.locator('[data-test="search-submit"]').click();

    const response = await searchResponse;
    const body = await response.json();
    const expectedNames = body.data.map(product => product.name);

    await expect.poll(async () =>
      (await page.locator('[data-test="product-name"]').allTextContents())
        .map(name => name.trim())
    ).toEqual(expectedNames);

    for (const name of expectedNames) {
      expect(name.toLowerCase()).toContain('hammer');
    }
  });

  test('UI-020: Search reset clears the search keyword', async ({ page }) => {
    await openHomeAfterProductsLoad(page);

    const search = page.locator('[data-test="search-query"]');

    await search.fill('hammer');
    await page.locator('[data-test="search-submit"]').click();
    await page.locator('[data-test="search-reset"]').click();

    await expect(search).toHaveValue('');
  });

  test('UI-021: Search with a non-matching keyword shows no products', async ({ page }) => {
    await openHomeAfterProductsLoad(page);

    const searchResponse = page.waitForResponse(response =>
      response.url().includes('/products') &&
      response.request().method() === 'QUERY' &&
      response.request().postData()?.includes('no_matching_qa_product_987654') &&
      response.status() === 200
    );

    await page.locator('[data-test="search-query"]')
      .fill('no_matching_qa_product_987654');

    await page.locator('[data-test="search-submit"]').click();
    await searchResponse;

    await expect(page.locator('[data-test="product-name"]')).toHaveCount(0);
  });
});
