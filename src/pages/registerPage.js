class RegisterPage {
  constructor(page) {
    this.page = page;
    this.form = page.locator('[data-test="register-form"]');
    this.firstName = page.locator('[data-test="first-name"]');
    this.lastName = page.locator('[data-test="last-name"]');
    this.dob = page.locator('[data-test="dob"]');
    this.country = page.locator('[data-test="country"]');
    this.postalCode = page.locator('[data-test="postal_code"]');
    this.houseNumber = page.locator('[data-test="house_number"]');
    this.street = page.locator('[data-test="street"]');
    this.city = page.locator('[data-test="city"]');
    this.state = page.locator('[data-test="state"]');
    this.phone = page.locator('[data-test="phone"]');
    this.email = page.locator('[data-test="email"]');
    this.password = page.locator('[data-test="password"]');
    this.submitButton = page.locator('[data-test="register-submit"]');
  }

  async goto() {
    await this.page.goto('/auth/register', { waitUntil: 'networkidle' });
  }
}

module.exports = { RegisterPage };
