const { test, expect } = require('@playwright/test');
const { ProductDetailsPage } = require('../../src/pages/productDetailsPage');

test.describe('Product Details UI', () => {
  test('should display product information', async ({ page }) => {
    const product = new ProductDetailsPage(page);

    await product.goto();

    await expect(product.productName).toContainText('Pliers');
    await expect(product.price).toBeVisible();
    await expect(product.description).toBeVisible();
    await expect(product.description).not.toBeEmpty();
  });

  test('should update product quantity', async ({ page }) => {
    const product = new ProductDetailsPage(page);

    await product.goto();

    await expect(product.quantity).toHaveValue('1');

    await product.increaseQuantity.click();
    await expect(product.quantity).toHaveValue('2');

    await product.decreaseQuantity.click();
    await expect(product.quantity).toHaveValue('1');
  });

  test('should not decrease quantity below one', async ({ page }) => {
    const product = new ProductDetailsPage(page);

    await product.goto();

    await expect(product.quantity).toHaveValue('1');

    await product.decreaseQuantity.click();

    await expect(product.quantity).toHaveValue('1');
  });

  test('should add product to cart', async ({ page }) => {
    const product = new ProductDetailsPage(page);

    await product.goto();

    await product.addToCartButton.click();

    await expect(page.locator('[role="alert"]')).toContainText(
      'Product added to shopping cart.'
    );
  });
});
