const { test, expect } = require('../fixtures/test');

test('TC06: contact us form', async ({ homePage, contactUsPage }) => {
  await homePage.contactLink.click();
  await contactUsPage.submit({
    name: 'Test User',
    email: 'qa@example.com',
    subject: 'Practice',
    message: 'Automation test message',
    file: { name: 'note.txt', mimeType: 'text/plain', buffer: Buffer.from('Sample attachment') },
  });
  await expect(contactUsPage.success).toBeVisible();
  await contactUsPage.homeButton.click();
  await expect(homePage.slider).toBeVisible();
});

test('TC07: test cases page opens', async ({ homePage, page }) => {
  await homePage.testCasesLink.click();
  await expect(page).toHaveURL(/\/test_cases/);
});

test('TC10: subscription on home page', async ({ homePage }) => {
  await homePage.subscribe('qa@example.com');
  await expect(homePage.subscribeSuccess).toBeVisible();
});

test('TC11: subscription on cart page', async ({ homePage, cartPage }) => {
  await homePage.cartLink.click();
  await cartPage.subscribe('qa@example.com');
  await expect(cartPage.subscribeSuccess).toBeVisible();
});

test('TC25: scroll up with arrow button', async ({ homePage }) => {
  await homePage.scrollToBottom();
  await homePage.scrollUpArrow.click();
  await expect(homePage.headline).toBeInViewport();
});

test('TC26: scroll up without arrow button', async ({ homePage }) => {
  await homePage.scrollToBottom();
  await homePage.scrollToTop();
  await expect(homePage.headline).toBeInViewport();
});
