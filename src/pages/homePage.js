class HomePage {
  constructor(page) {
    this.page = page;
    this.heading = page.getByText('Practice Software Testing - Toolshop', {
      exact: true,
    });
    this.homeLink = page.getByRole('link', { name: 'Home', exact: true });
    this.contactLink = page.getByRole('link', { name: 'Contact', exact: true });
    this.signInLink = page.getByRole('link', { name: 'Sign in', exact: true });
    this.productLinks = page.locator('a[href*="/product/"]');
  }

  async goto() {
    return this.page.goto('/');
  }

  async isLoaded() {
    return this.heading.isVisible();
  }

  async getProductCount() {
    await this.productLinks.first().waitFor({ state: 'visible' });
    return this.productLinks.count();
  }
}

module.exports = { HomePage };
