/** Header, footer and cart popup shared by every page. */
class BasePage {
  constructor(page) {
    this.page = page;
    const nav = page.locator('.navbar-nav');
    this.productsLink = nav.locator('a[href="/products"]');
    this.cartLink = nav.locator('a[href="/view_cart"]');
    this.loginLink = nav.locator('a[href="/login"]');
    this.testCasesLink = nav.locator('a[href="/test_cases"]');
    this.contactLink = nav.locator('a[href="/contact_us"]');
    this.logoutLink = nav.locator('a[href="/logout"]');
    this.deleteAccountLink = nav.locator('a[href="/delete_account"]');
    this.loggedInAs = nav.getByText('Logged in as');

    this.subscribeInput = page.locator('#susbscribe_email'); // typo is the site's own id
    this.subscribeButton = page.locator('#subscribe');
    this.subscribeSuccess = page.locator('#success-subscribe .alert-success');

    this.cartModal = page.locator('#cartModal');
  }

  async goto(path = '/') {
    await this.page.goto(path, { waitUntil: 'domcontentloaded' });
  }

  async subscribe(email) {
    await this.subscribeInput.fill(email);
    await this.subscribeButton.click();
  }

  async continueShopping() {
    await this.cartModal.locator('button.close-modal').click();
    await this.cartModal.waitFor({ state: 'hidden' });
  }

  async viewCartFromModal() {
    await this.cartModal.locator('a[href="/view_cart"]').click();
  }
}

module.exports = { BasePage };
