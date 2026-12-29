const { test, expect } = require('@playwright/test');

test.describe('Product Search UI Tests', () => {
  test('UI-019: Search products using a matching keyword', async ({ page }) => {
    await page.goto('/');
    await page.locator('[data-test="search-query"]').fill('hammer');
    await page.locator('[data-test="search-submit"]').click();

    await expect(page.locator('[data-test="product-name"]').first())
      .toBeVisible();

    const names = await page.locator('[data-test="product-name"]')
      .allTextContents();

    expect(names.length).toBeGreaterThan(0);

    for (const name of names) {
      expect(name.toLowerCase()).toContain('hammer');
    }
  });

  test('UI-020: Search reset clears the search keyword', async ({ page }) => {
    await page.goto('/');

    const search = page.locator('[data-test="search-query"]');

    await search.fill('hammer');
    await page.locator('[data-test="search-submit"]').click();

    await page.locator('[data-test="search-reset"]').click();

    await expect(search).toHaveValue('');
  });

  test('UI-021: Search with a non-matching keyword shows no products', async ({ page }) => {
    await page.goto('/');

    await page.locator('[data-test="search-query"]')
      .fill('no_matching_qa_product_987654');

    await page.locator('[data-test="search-submit"]').click();

    await expect(page.locator('[data-test="product-name"]'))
      .toHaveCount(0);
  });
});
