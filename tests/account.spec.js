const { test, expect } = require('../fixtures/test');
const { newUser } = require('../utils/testData');

test('TC01: register user', async ({ account }) => {
  await account.register();
  await account.remove();
});

test('TC02: login with correct credentials', async ({ account, homePage, loginPage }) => {
  const user = await account.register();
  await homePage.logoutLink.click();
  await loginPage.login(user.email, user.password);
  await expect(homePage.loggedInAs).toContainText(user.name);
  await account.remove();
});

test('TC03: login with incorrect credentials', async ({ homePage, loginPage }) => {
  await homePage.loginLink.click();
  await loginPage.login(newUser().email, 'wrong-password');
  await expect(loginPage.loginError).toBeVisible();
});

test('TC04: logout user', async ({ account, homePage, loginPage }) => {
  const user = await account.register();
  await homePage.logoutLink.click();
  await expect(loginPage.loginButton).toBeVisible();
  await loginPage.login(user.email, user.password); // log back in to clean up
  await account.remove();
});

test('TC05: register with an existing email', async ({ account, homePage, loginPage }) => {
  const user = await account.register();
  await homePage.logoutLink.click();
  await loginPage.startSignup(user.name, user.email);
  await expect(loginPage.emailExistsError).toBeVisible();
  await loginPage.login(user.email, user.password);
  await account.remove();
});
