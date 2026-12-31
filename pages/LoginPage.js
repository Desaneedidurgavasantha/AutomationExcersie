const { BasePage } = require('./BasePage');


class LoginPage extends BasePage {
  constructor(page) {
    super(page);
    this.loginButton = page.getByTestId('login-button');
    this.loginError = page.getByText('Your email or password is incorrect!');
    this.emailExistsError = page.getByText('Email Address already exist!');
  }

  async login(email, password) {
    await this.page.getByTestId('login-email').fill(email);
    await this.page.getByTestId('login-password').fill(password);
    await this.loginButton.click();
  }

  async startSignup(name, email) {
    await this.page.getByTestId('signup-name').fill(name);
    await this.page.getByTestId('signup-email').fill(email);
    await this.page.getByTestId('signup-button').click();
  }
}

module.exports = { LoginPage };
