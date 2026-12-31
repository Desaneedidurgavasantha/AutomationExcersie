const { BasePage } = require('./BasePage');

/** Product list, search results, category pages and brand pages. */
class ProductsPage extends BasePage {
  constructor(page) {
    super(page);
    this.title = page.locator('.features_items .title');
    this.cards = page.locator('.features_items .product-image-wrapper');
    this.names = page.locator('.features_items .productinfo p');
    this.addButtons = page.locator('.features_items .productinfo a.add-to-cart');
  }

  async search(term) {
    await this.page.locator('#search_product').fill(term);
    await this.page.locator('#submit_search').click();
  }

  async viewProduct(id) {
    await this.page.locator(`a[href="/product_details/${id}"]`).click();
  }

  async addToCart(id) {
    await this.page.locator(`.features_items .productinfo a[data-product-id="${id}"]`).click();
  }

  /** Adds every listed product to the cart and returns how many were added. */
  async addAllListedToCart() {
    const count = await this.addButtons.count();
    for (let i = 0; i < count; i++) {
      await this.addButtons.nth(i).click();
      await this.continueShopping();
    }
    return count;
  }

  async openCategory(group, id) {
    await this.page.locator(`#accordian a[href="#${group}"]`).click();
    await this.page.locator(`a[href="/category_products/${id}"]`).click();
  }

  async openBrand(brand) {
    await this.page.locator(`.brands-name a[href="/brand_products/${brand}"]`).click();
  }
}

module.exports = { ProductsPage };
