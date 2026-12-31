const base = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { SignupPage } = require('../pages/SignupPage');
const { ProductsPage } = require('../pages/ProductsPage');
const { ProductDetailPage } = require('../pages/ProductDetailPage');
const { CartPage } = require('../pages/CartPage');
const { CheckoutPage } = require('../pages/CheckoutPage');
const { ContactUsPage } = require('../pages/ContactUsPage');
const { newUser } = require('../utils/testData');

const { expect } = base;
const use_ = (PageClass) => async ({ page }, use) => use(new PageClass(page));

const test = base.test.extend({
  // Block ads, which otherwise cover buttons on this site.
  page: async ({ page }, use) => {
    await page.route(/googlesyndication|doubleclick|googleadservices/, (route) => route.abort());
    await use(page);
  },

  homePage: async ({ page }, use) => {
    const home = new HomePage(page);
    await home.goto('/');
    await expect(home.slider).toBeVisible();
    await use(home);
  },

  loginPage: use_(LoginPage),
  signupPage: use_(SignupPage),
  productsPage: use_(ProductsPage),
  productDetailPage: use_(ProductDetailPage),
  cartPage: use_(CartPage),
  checkoutPage: use_(CheckoutPage),
  contactUsPage: use_(ContactUsPage),

  /** Account actions reused across tests. */
  account: async ({ homePage, loginPage, signupPage }, use) => {
    await use({
      async register(user = newUser()) {
        await homePage.loginLink.click();
        await loginPage.startSignup(user.name, user.email);
        await signupPage.createAccount(user);
        await expect(signupPage.accountCreated).toBeVisible();
        await signupPage.continueButton.click();
        await expect(homePage.loggedInAs).toContainText(user.name);
        return user;
      },
      async remove() {
        await homePage.deleteAccountLink.click();
        await expect(signupPage.accountDeleted).toBeVisible();
        await signupPage.continueButton.click();
      },
    });
  },
});

module.exports = { test, expect };
