const { test, expect } = require('@playwright/test');

async function openHomeAfterProductsLoad(page) {
  await page.goto('/', { waitUntil: 'domcontentloaded' });
  await expect(page.locator('[data-test="product-name"]').first()).toBeVisible({ timeout: 20000 });
}

test.describe('Product Search UI Tests', () => {
  test('UI-019: Search products using a matching keyword', async ({ page }) => {
    await openHomeAfterProductsLoad(page);

    await page.locator('[data-test="search-query"]').fill('hammer');
    await page.locator('[data-test="search-submit"]').click();

    await expect.poll(async () =>
      (await page.locator('[data-test="product-name"]').allTextContents()).map(name => name.trim().toLowerCase())
    ).toContain('thor hammer');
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

    await page.locator('[data-test="search-query"]').fill('no_matching_qa_product_987654');
    await page.locator('[data-test="search-submit"]').click();

    await expect(page.locator('[data-test="product-name"]')).toHaveCount(0);
  });
});
