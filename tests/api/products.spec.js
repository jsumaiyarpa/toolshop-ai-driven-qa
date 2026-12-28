
const { test, expect } = require('@playwright/test');

const API_BASE_URL =
  process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

test.describe('Products API', () => {
  // TC-099 | API-04 | P1
  test('TC-099: Retrieve the product list', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/products`);

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(Array.isArray(result.data)).toBe(true);
    expect(result.data.length).toBeGreaterThan(0);
    expect(typeof result.current_page).toBe('number');
    expect(typeof result.last_page).toBe('number');
    expect(typeof result.total).toBe('number');

    for (const product of result.data) {
      expect(typeof product.id).toBe('string');
      expect(typeof product.name).toBe('string');
      expect(typeof product.price).toBe('number');
    }
  });

  // TC-100 | API-04 | P2
  test('TC-100: Retrieve products using a page parameter', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/products`, {
      params: { page: 1 },
    });

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(result.current_page).toBe(1);
    expect(Array.isArray(result.data)).toBe(true);
  });

    // TC-101 | API-05 | P1
  test('TC-101: Filter products by brand', async ({ request }) => {
    const listResponse = await request.get(`${API_BASE_URL}/products`);
    expect(listResponse.status()).toBe(200);

    const list = await listResponse.json();
    const brandId = list.data[0].brand.id;

    const response = await request.get(`${API_BASE_URL}/products`, {
      params: { by_brand: brandId },
    });

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(result.data.length).toBeGreaterThan(0);

    for (const product of result.data) {
      expect(product.brand.id).toBe(brandId);
    }
  });

  // TC-102 | API-05 | P1
  test('TC-102: Filter products by category', async ({ request }) => {
    const listResponse = await request.get(`${API_BASE_URL}/products`);
    expect(listResponse.status()).toBe(200);

    const list = await listResponse.json();
    const categoryId = list.data[0].category.id;

    const response = await request.get(`${API_BASE_URL}/products`, {
      params: { by_category: categoryId },
    });

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(result.data.length).toBeGreaterThan(0);

    for (const product of result.data) {
      expect(product.category.id).toBe(categoryId);
    }
  });

  // TC-103 | API-06 | P1
  test('TC-103: Search products using a matching term', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/products/search`, {
      params: { q: 'hammer' },
    });

    expect(response.status()).toBe(200);

    const result = await response.json();

    expect(Array.isArray(result.data)).toBe(true);

    for (const product of result.data) {
      expect(product.name.toLowerCase()).toContain('hammer');
    }
  });

  // TC-104 | API-06 | P2
  test('TC-104: Search products using an empty query', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/products/search`, {
      params: { q: '' },
    });

    // Record the observed response without assuming an undocumented status.
    expect([200, 400, 422]).toContain(response.status());
  });

  // TC-105 | API-11 | P1
  test('TC-105: Retrieve a product using a valid ID', async ({ request }) => {
    const listResponse = await request.get(`${API_BASE_URL}/products`);

    expect(listResponse.status()).toBe(200);

    const list = await listResponse.json();
    const productId = list.data[0].id;

    const response = await request.get(
      `${API_BASE_URL}/products/${productId}`
    );

    expect(response.status()).toBe(200);

    const product = await response.json();

    expect(product.id).toBe(productId);
    expect(typeof product.name).toBe('string');
    expect(typeof product.price).toBe('number');
    expect(typeof product.description).toBe('string');
  });

  
  // TC-106 | API-11 | P2
  test('TC-106: Retrieve a product using a nonexistent ID', async ({ request }) => {
    const response = await request.get(
      `${API_BASE_URL}/products/nonexistent-qa-product-id`
    );

    expect(response.status()).toBe(404);

    const result = await response.json();

    expect(result.message).toBe('Requested item not found');
  });

});

const { test: authTest } = require('../../src/fixtures/auth.fixture');

// TC-107 | API-12 | P1
authTest('TC-107: Update a product using the product API', async ({
  request,
  authenticatedAdminApi,
}) => {
  const [categoriesRes, brandsRes, imagesRes] = await Promise.all([
    request.get(`${API_BASE_URL}/categories`),
    request.get(`${API_BASE_URL}/brands`),
    request.get(`${API_BASE_URL}/images`),
  ]);

  const categories = categoriesRes.ok() ? await categoriesRes.json() : [];
  const brands = brandsRes.ok() ? await brandsRes.json() : [];
  const images = imagesRes.ok() ? await imagesRes.json() : [];

  const categoryId =
    categories[0]?.id || categories.data?.[0]?.id || '01MAZ3TH3G1MB4ZENENGZB3BHA';
  const brandId =
    brands[0]?.id || brands.data?.[0]?.id || '01MAZ3TGSXKYHN0PR6A1N27A56';
  const imageId =
    images[0]?.id || images.data?.[0]?.id || '01MAZ3TH441EK26VF3SK7CC1YM';

  const stamp = Date.now();
  const originalName = `QA Temporary Product ${stamp}`;
  const updatedName = `QA Updated Product ${stamp}`;

  const productData = {
    name: originalName,
    description: 'Temporary product created for API-12 update testing.',
    price: 1.23,
    category_id: categoryId,
    brand_id: brandId,
    product_image_id: imageId,
    is_location_offer: false,
    is_rental: false,
    co2_rating: 'A',
  };

  let productId;

  try {
    const createResponse = await authenticatedAdminApi.post(
      '/products',
      productData
    );

    if (![200, 201].includes(createResponse.status())) {
      const body = await createResponse.text();
      console.error(`POST /products failed (${createResponse.status()}):`, body);
    }

    expect([200, 201]).toContain(createResponse.status());

    const createdProduct = await createResponse.json();
    productId = createdProduct.id || createdProduct.product?.id;
    expect(productId).toBeTruthy();

    const updateResponse = await authenticatedAdminApi.put(
      `/products/${productId}`,
      {
        ...productData,
        name: updatedName,
        price: 2.5,
      }
    );

    expect(updateResponse.status()).toBe(200);

    const updateResult = await updateResponse.json();
    expect(updateResult.success).toBe(true);

    const getResponse = await authenticatedAdminApi.get(
      `/products/${productId}`
    );

    expect(getResponse.status()).toBe(200);

    const updatedProduct = await getResponse.json();
    expect(updatedProduct.id).toBe(productId);
    expect(updatedProduct.name).toBe(updatedName);
    expect(updatedProduct.price).toBe(2.5);
  } finally {
    if (productId) {
      const deleteResponse = await authenticatedAdminApi.delete(
        `/products/${productId}`
      );
      expect([200, 204]).toContain(deleteResponse.status());
    }
  }
});
