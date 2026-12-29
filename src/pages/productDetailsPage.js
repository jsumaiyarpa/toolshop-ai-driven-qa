class ProductDetailsPage {
  constructor(page) {
    this.page = page;
    this.productName = page.locator('[data-test="product-name"]');
    this.price = page.locator('[data-test="unit-price"]');
    this.description = page.locator('[data-test="product-description"]');
    this.quantity = page.locator('[data-test="quantity"]');
    this.increaseQuantity = page.locator('[data-test="increase-quantity"]');
    this.decreaseQuantity = page.locator('[data-test="decrease-quantity"]');
    this.addToCartButton = page.locator('[data-test="add-to-cart"]');
  }

  async goto(productId = '01MB1SNC5BPQ4020994WTYVBNS') {
    await this.page.goto(`/product/${productId}`, {
      waitUntil: 'domcontentloaded'
    });
  }
}

module.exports = { ProductDetailsPage };



