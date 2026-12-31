const { BasePage } = require('./BasePage');

class ContactUsPage extends BasePage {
  constructor(page) {
    super(page);
    this.success = page.locator('.status.alert-success');
    this.homeButton = page.locator('#form-section a.btn-success');
  }

  async submit({ name, email, subject, message, file }) {
    await this.page.waitForLoadState('load'); // the form's script must be ready
    await this.page.getByTestId('name').fill(name);
    await this.page.getByTestId('email').fill(email);
    await this.page.getByTestId('subject').fill(subject);
    await this.page.getByTestId('message').fill(message);
    await this.page.locator('input[name="upload_file"]').setInputFiles(file);
    this.page.once('dialog', (dialog) => dialog.accept());
    await this.page.getByTestId('submit-button').click();
  }
}

module.exports = { ContactUsPage };
