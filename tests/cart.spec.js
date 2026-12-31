const { test, expect } = require('../fixtures/test');

const rupees = async (locator) => Number((await locator.innerText()).replace(/\D/g, ''));

async function addTwoProducts(homePage, productsPage) {
  await homePage.productsLink.click();
  await productsPage.addToCart(1);
  await productsPage.continueShopping();
  await productsPage.addToCart(2);
  await productsPage.viewCartFromModal();
}

test('TC12: add products to cart', async ({ homePage, productsPage, cartPage }) => {
  await addTwoProducts(homePage, productsPage);
  await expect(cartPage.rows).toHaveCount(2);
  for (const id of [1, 2]) {
    await expect(cartPage.quantity(id)).toHaveText('1');
    expect(await rupees(cartPage.total(id))).toBe(await rupees(cartPage.price(id)));
  }
});

test('TC13: product quantity in cart', async ({ homePage, productsPage, productDetailPage, cartPage }) => {
  await homePage.productsLink.click();
  await productsPage.viewProduct(1);
  await productDetailPage.addToCartWithQuantity(4);
  await productDetailPage.viewCartFromModal();
  await expect(cartPage.quantity(1)).toHaveText('4');
});

test('TC17: remove products from cart', async ({ homePage, productsPage, cartPage }) => {
  await addTwoProducts(homePage, productsPage);
  await cartPage.remove(1);
  await expect(cartPage.row(1)).toHaveCount(0);
  await expect(cartPage.row(2)).toBeVisible();
});

test('TC20: cart is kept after login', async ({ account, homePage, loginPage, productsPage, cartPage }) => {
  const user = await account.register();
  await homePage.logoutLink.click();

  await homePage.productsLink.click();
  await productsPage.search('Jeans');
  await expect(productsPage.title).toHaveText(/searched products/i);
  const added = await productsPage.addAllListedToCart();
  expect(added).toBeGreaterThan(0);
  await homePage.cartLink.click();
  await expect(cartPage.rows).toHaveCount(added);

  await homePage.loginLink.click();
  await loginPage.login(user.email, user.password);
  await homePage.cartLink.click();
  await expect(cartPage.rows).toHaveCount(added);
  await account.remove();
});

test('TC22: add to cart from recommended items', async ({ homePage, cartPage }) => {
  await homePage.addRecommendedItem();
  await homePage.viewCartFromModal();
  await expect(cartPage.rows).toHaveCount(1);
});
