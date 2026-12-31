const { BasePage } = require('./BasePage');

class ProductDetailPage extends BasePage {
  constructor(page) {
    super(page);
    const info = page.locator('.product-information');
    this.details = [
      info.locator('h2'),
      info.getByText('Category:'),
      info.locator('span span'),
      info.getByText('Availability:'),
      info.getByText('Condition:'),
      info.getByText('Brand:'),
    ];
    this.reviewSuccess = page.locator('#review-section .alert-success');
  }

  async addToCartWithQuantity(quantity) {
    await this.page.locator('#quantity').fill(String(quantity));
    await this.page.locator('button.cart').click();
  }

  async submitReview(name, email, review) {
    await this.page.locator('#name').fill(name);
    await this.page.locator('#email').fill(email);
    await this.page.locator('#review').fill(review);
    await this.page.locator('#button-review').click();
  }
}

module.exports = { ProductDetailPage };
