const { test, expect } = require('@playwright/test');
const { RegisterPage } = require('../../src/pages/registerPage');

test.describe('Registration Page UI Tests', () => {
  test('should display registration form and important fields', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.goto();

    await expect(registerPage.form).toBeVisible();
    await expect(registerPage.firstName).toBeVisible();
    await expect(registerPage.lastName).toBeVisible();
    await expect(registerPage.dob).toBeVisible();
    await expect(registerPage.country).toBeVisible();
    await expect(registerPage.email).toBeVisible();
    await expect(registerPage.password).toBeVisible();
    await expect(registerPage.submitButton).toBeVisible();
  });

  test('should validate required fields on empty submission', async ({ page }) => {
    const registerPage = new RegisterPage(page);

    await registerPage.goto();
    await registerPage.submitButton.click();

    const requiredFields = [
      registerPage.firstName,
      registerPage.lastName,
      registerPage.dob,
      registerPage.country,
      registerPage.postalCode,
      registerPage.street,
      registerPage.city,
      registerPage.state,
      registerPage.phone,
      registerPage.email,
      registerPage.password,
    ];

    for (const field of requiredFields) {
      await expect(field).toHaveAttribute('aria-invalid', 'true');
    }

    await expect(page.getByText('House number is required')).toBeVisible();
  });
});
