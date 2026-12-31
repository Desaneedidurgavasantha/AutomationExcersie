const { BasePage } = require('./BasePage');

class CartPage extends BasePage {
  constructor(page) {
    super(page);
    this.rows = page.locator('#cart_info_table tbody tr[id^="product-"]');
    this.checkoutButton = page.locator('a.check_out');
  }

  row(id) { return this.page.locator(`#product-${id}`); }
  price(id) { return this.row(id).locator('.cart_price p'); }
  quantity(id) { return this.row(id).locator('.cart_quantity button'); }
  total(id) { return this.row(id).locator('.cart_total_price'); }

  async remove(id) {
    await this.row(id).locator('a.cart_quantity_delete').click();
  }

  async proceedToCheckout() {
    await this.checkoutButton.click();
  }

  /** Guests get a popup that leads to Register / Login. */
  async checkoutAsGuest() {
    await this.checkoutButton.click();
    await this.page.locator('#checkoutModal a[href="/login"]').click();
  }
}

module.exports = { CartPage };
