const { BasePage } = require('./BasePage');

/** Account details form and the account created / deleted screens. */
class SignupPage extends BasePage {
  constructor(page) {
    super(page);
    this.accountCreated = page.getByTestId('account-created');
    this.accountDeleted = page.getByTestId('account-deleted');
    this.continueButton = page.getByTestId('continue-button');
  }

  async createAccount(user) {
    const field = (id) => this.page.getByTestId(id);
    await this.page.locator('#id_gender2').check();
    await field('password').fill(user.password);
    await field('days').selectOption('20');
    await field('months').selectOption({ label: 'November' });
    await field('years').selectOption('2000');
    await this.page.locator('#newsletter').check();
    await this.page.locator('#optin').check();
    await field('first_name').fill(user.firstName);
    await field('last_name').fill(user.lastName);
    await field('company').fill('QA Practice');
    await field('address').fill(user.address);
    await field('address2').fill('Near Test Lab');
    await field('country').selectOption('India');
    await field('state').fill(user.state);
    await field('city').fill(user.city);
    await field('zipcode').fill(user.zipcode);
    await field('mobile_number').fill(user.mobile);
    await field('create-account').click();
  }
}

module.exports = { SignupPage };
