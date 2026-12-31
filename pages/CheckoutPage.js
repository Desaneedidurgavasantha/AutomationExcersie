const { BasePage } = require('./BasePage');

/** Checkout review, payment and order confirmation. */
class CheckoutPage extends BasePage {
  constructor(page) {
    super(page);
    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
    this.orderReview = page.locator('#cart_info');
    this.orderPlaced = page.getByTestId('order-placed');
    this.invoiceLink = page.locator('a[href^="/download_invoice"]');
    this.continueButton = page.getByTestId('continue-button');
  }

  async placeOrder(comment) {
    await this.page.locator('textarea[name="message"]').fill(comment);
    await this.page.locator('a[href="/payment"]').click();
  }

  async pay(card) {
    await this.page.getByTestId('name-on-card').fill(card.name);
    await this.page.getByTestId('card-number').fill(card.number);
    await this.page.getByTestId('cvc').fill(card.cvc);
    await this.page.getByTestId('expiry-month').fill(card.month);
    await this.page.getByTestId('expiry-year').fill(card.year);
    await this.page.getByTestId('pay-button').click();
  }

  async downloadInvoice() {
    const download = this.page.waitForEvent('download');
    await this.invoiceLink.click();
    return download;
  }
}

module.exports = { CheckoutPage };
