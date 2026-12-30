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

  async goto(productId = process.env.TEST_PRODUCT_ID) {
    let targetId = productId;
    if (!targetId) {
      const apiBase = process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';
      const res = await this.page.request.get(`${apiBase}/products?page=1`);
      if (res.ok()) {
        const json = await res.json();
        const pliers = (json.data || []).find(p => /pliers/i.test(p.name));
        targetId = (pliers || (json.data && json.data[0]))?.id;
      }
    }
    targetId = targetId || '01MB3D5BXJ0E0EECVVPDQYAGHT';
    await this.page.goto(`/product/${targetId}`, {
      waitUntil: 'domcontentloaded'
    });
  }
}

module.exports = { ProductDetailsPage };
