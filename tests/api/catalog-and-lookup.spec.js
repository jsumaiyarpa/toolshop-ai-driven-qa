const { test, expect } = require('@playwright/test');

const API_BASE_URL =
  process.env.API_BASE_URL || 'https://api.practicesoftwaretesting.com';

test.describe('Catalog and Lookup API', () => {

  // TC-131 | Category retrieval
  test('TC-131: Retrieve categories with valid response structure', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/categories`);

    expect(response.status()).toBe(200);

    const categories = await response.json();

    expect(Array.isArray(categories)).toBe(true);

    for (const category of categories) {
      expect(typeof category.id).toBe('string');
      expect(typeof category.name).toBe('string');
      expect(typeof category.slug).toBe('string');
    }
  });

  // TC-132 | Category tree
  test('TC-132: Retrieve categories including subcategories', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/categories/tree`);

    expect(response.status()).toBe(200);

    const categories = await response.json();

    expect(Array.isArray(categories)).toBe(true);

    for (const category of categories) {
      expect(typeof category.id).toBe('string');
      expect(Array.isArray(category.sub_categories)).toBe(true);
    }
  });

  // TC-133 | Category tree filtering
  test('TC-133: Filter category tree using an existing category slug', async ({ request }) => {
    const listResponse = await request.get(`${API_BASE_URL}/categories`);
    expect(listResponse.status()).toBe(200);

    const categories = await listResponse.json();
    expect(categories.length).toBeGreaterThan(0);

    const slug = categories[0].slug;

    const response = await request.get(`${API_BASE_URL}/categories/tree`, {
      params: { by_category_slug: slug },
    });

    expect(response.status()).toBe(200);

    const result = await response.json();
    expect(Array.isArray(result)).toBe(true);
  });

  // TC-134 | Category search
  test('TC-134: Search categories using an existing category name', async ({ request }) => {
    const listResponse = await request.get(`${API_BASE_URL}/categories`);
    expect(listResponse.status()).toBe(200);

    const categories = await listResponse.json();
    expect(categories.length).toBeGreaterThan(0);

    const searchTerm = categories[0].name;

    const response = await request.get(`${API_BASE_URL}/categories/search`, {
      params: { q: searchTerm },
    });

    expect(response.status()).toBe(200);

    const results = await response.json();
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBeGreaterThan(0);

    for (const category of results) {
      expect(typeof category.name).toBe('string');
    }
  });

  // TC-135 | Brand search
  test('TC-135: Search brands using an existing brand name', async ({ request }) => {
    const listResponse = await request.get(`${API_BASE_URL}/brands`);
    expect(listResponse.status()).toBe(200);

    const brands = await listResponse.json();
    expect(brands.length).toBeGreaterThan(0);

    const searchTerm = brands[0].name;

    const response = await request.get(`${API_BASE_URL}/brands/search`, {
      params: { q: searchTerm },
    });

    expect(response.status()).toBe(200);

    const results = await response.json();
    expect(Array.isArray(results)).toBe(true);
    expect(results.length).toBeGreaterThan(0);

    for (const brand of results) {
      expect(typeof brand.id).toBe('string');
      expect(typeof brand.name).toBe('string');
      expect(typeof brand.slug).toBe('string');
    }
  });

  // TC-136 | Related products
  test('TC-136: Retrieve related products for an existing product', async ({ request }) => {
    const listResponse = await request.get(`${API_BASE_URL}/products`);
    expect(listResponse.status()).toBe(200);

    const products = await listResponse.json();
    expect(products.data.length).toBeGreaterThan(0);

    const productId = products.data[0].id;

    const response = await request.get(
      `${API_BASE_URL}/products/${productId}/related`
    );

    expect(response.status()).toBe(200);

    const relatedProducts = await response.json();
    expect(Array.isArray(relatedProducts)).toBe(true);

    for (const product of relatedProducts) {
      expect(typeof product.id).toBe('string');
      expect(typeof product.name).toBe('string');
      expect(typeof product.price).toBe('number');
    }
  });

  // TC-137 | Product specifications
  test('TC-137: Retrieve specifications for an existing product', async ({ request }) => {
    const listResponse = await request.get(`${API_BASE_URL}/products`);
    expect(listResponse.status()).toBe(200);

    const products = await listResponse.json();
    expect(products.data.length).toBeGreaterThan(0);

    const productId = products.data[0].id;

    const response = await request.get(
      `${API_BASE_URL}/products/${productId}/specs`
    );

    expect(response.status()).toBe(200);

    const specs = await response.json();
    expect(Array.isArray(specs)).toBe(true);

    for (const spec of specs) {
      expect(typeof spec.id).toBe('string');
      expect(typeof spec.product_id).toBe('string');
      expect(typeof spec.spec_name).toBe('string');
      expect(typeof spec.spec_value).toBe('string');
    }
  });

  // TC-138 | Specification names
  test('TC-138: Retrieve distinct product specification names', async ({ request }) => {
    const response = await request.get(
      `${API_BASE_URL}/product-specs/names`
    );

    expect(response.status()).toBe(200);

    const result = await response.json();
    expect(result).toBeDefined();
  });

  // TC-139 | Image retrieval
  test('TC-139: Retrieve images with valid response structure', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/images`);

    expect(response.status()).toBe(200);

    const images = await response.json();
    expect(Array.isArray(images)).toBe(true);

    for (const image of images) {
      expect(typeof image.id).toBe('string');
      expect(typeof image.file_name).toBe('string');
      expect(typeof image.title).toBe('string');
    }
  });

  // TC-140 | Postcode lookup missing country
  test('TC-140: Reject postcode lookup when country is missing', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/postcode-lookup`, {
      params: { postcode: '1012AB' },
    });

    expect(response.status()).toBe(422);
  });

  // TC-141 | Postcode lookup missing postcode
  test('TC-141: Reject postcode lookup when postcode is missing', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/postcode-lookup`, {
      params: { country: 'The Netherlands' },
    });

    expect(response.status()).toBe(422);
  });

  // TC-142 | Country length validation
  test('TC-142: Reject postcode lookup when country exceeds maximum length', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/postcode-lookup`, {
      params: {
        country: 'A'.repeat(41),
        postcode: '1012AB',
      },
    });

    expect(response.status()).toBe(422);
  });

  // TC-143 | Postcode length validation
  test('TC-143: Reject postcode lookup when postcode exceeds maximum length', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/postcode-lookup`, {
      params: {
        country: 'The Netherlands',
        postcode: '12345678901',
      },
    });

    expect(response.status()).toBe(422);
  });

    // TC-144 | Valid postcode lookup
  test('TC-144: Retrieve address details using valid country and postcode', async ({ request }) => {
    const response = await request.get(`${API_BASE_URL}/postcode-lookup`, {
      params: {
        country: 'The Netherlands',
        postcode: '1012AB',
      },
    });

    expect(response.status()).toBe(200);

    const body = await response.json();

    expect(typeof body.street).toBe('string');
    expect(typeof body.house_number).toBe('string');
    expect(typeof body.city).toBe('string');
    expect(typeof body.state).toBe('string');
    expect(body.country).toBe('THE NETHERLANDS');
    expect(body.postcode).toBe('1012AB');
  });

});
