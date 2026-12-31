const { test, expect } = require('../fixtures/test');
const { testCard } = require('../utils/testData');

async function addProduct(homePage, productsPage) {
  await homePage.productsLink.click();
  await productsPage.addToCart(1);
  await productsPage.viewCartFromModal();
}

async function payFromCart(homePage, cartPage, checkoutPage) {
  await homePage.cartLink.click();
  await cartPage.proceedToCheckout();
  await expect(checkoutPage.orderReview).toBeVisible();
  await checkoutPage.placeOrder('Please deliver in the morning');
  await checkoutPage.pay(testCard);
  await expect(checkoutPage.orderPlaced).toBeVisible();
}

test('TC14: place order, register during checkout', async ({ account, homePage, productsPage, cartPage, checkoutPage }) => {
  await addProduct(homePage, productsPage);
  await cartPage.checkoutAsGuest();
  await account.register();
  await payFromCart(homePage, cartPage, checkoutPage);
  await account.remove();
});

test('TC15: place order, register before checkout', async ({ account, homePage, productsPage, cartPage, checkoutPage }) => {
  await account.register();
  await addProduct(homePage, productsPage);
  await payFromCart(homePage, cartPage, checkoutPage);
  await account.remove();
});

test('TC16: place order, login before checkout', async ({ account, homePage, loginPage, productsPage, cartPage, checkoutPage }) => {
  const user = await account.register();
  await homePage.logoutLink.click();
  await loginPage.login(user.email, user.password);
  await addProduct(homePage, productsPage);
  await payFromCart(homePage, cartPage, checkoutPage);
  await account.remove();
});

test('TC23: address details on checkout page', async ({ account, homePage, productsPage, cartPage, checkoutPage }) => {
  const user = await account.register();
  await addProduct(homePage, productsPage);
  await cartPage.proceedToCheckout();
  for (const block of [checkoutPage.deliveryAddress, checkoutPage.billingAddress]) {
    for (const value of [user.firstName, user.lastName, user.address, user.city, user.state, user.zipcode, user.mobile]) {
      await expect(block).toContainText(value);
    }
  }
  await account.remove();
});

test('TC24: download invoice after purchase', async ({ account, homePage, productsPage, cartPage, checkoutPage }) => {
  await account.register();
  await addProduct(homePage, productsPage);
  await payFromCart(homePage, cartPage, checkoutPage);
  const invoice = await checkoutPage.downloadInvoice();
  expect(invoice.suggestedFilename()).toContain('invoice');
  await checkoutPage.continueButton.click();
  await account.remove();
});
