const { BasePage } = require('./BasePage');

class HomePage extends BasePage {
  constructor(page) {
    super(page);
    this.slider = page.locator('#slider-carousel');
    this.headline = page.locator('#slider-carousel .item.active h2');
    this.scrollUpArrow = page.locator('#scrollUp');
    this.recommendedAdd = page.locator('.recommended_items .item.active a.add-to-cart').first();
  }

  async scrollToBottom() {
    await this.page.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
  }

  async scrollToTop() {
    await this.page.evaluate(() => window.scrollTo(0, 0));
  }

  async addRecommendedItem() {
    await this.recommendedAdd.click();
  }
}

module.exports = { HomePage };
