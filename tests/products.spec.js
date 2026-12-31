const { test, expect } = require('../fixtures/test');

test('TC08: all products and product detail', async ({ homePage, productsPage, productDetailPage }) => {
  await homePage.productsLink.click();
  await expect(productsPage.cards.first()).toBeVisible();
  await productsPage.viewProduct(1);
  for (const detail of productDetailPage.details) {
    await expect(detail).toBeVisible();
  }
});

test('TC09: search product', async ({ homePage, productsPage }) => {
  await homePage.productsLink.click();
  await productsPage.search('Top');
  await expect(productsPage.title).toHaveText(/searched products/i);
  // The site also matches on category, so not every name has to contain the term.
  await expect(productsPage.names.filter({ hasText: /top/i }).first()).toBeVisible();
});

test('TC18: view category products', async ({ homePage, productsPage }) => {
  await productsPage.openCategory('Women', 1);
  await expect(productsPage.title).toHaveText(/women - dress products/i);
  await productsPage.openCategory('Men', 3);
  await expect(productsPage.title).toHaveText(/men - tshirts products/i);
});

test('TC19: view brand products', async ({ homePage, productsPage }) => {
  await homePage.productsLink.click();
  for (const brand of ['Polo', 'Madame']) {
    await productsPage.openBrand(brand);
    await expect(productsPage.title).toContainText(brand, { ignoreCase: true });
    await expect(productsPage.cards.first()).toBeVisible();
  }
});

test('TC21: add review on product', async ({ homePage, productsPage, productDetailPage }) => {
  await homePage.productsLink.click();
  await productsPage.viewProduct(1);
  await productDetailPage.submitReview('Test User', 'qa@example.com', 'Practice review');
  await expect(productDetailPage.reviewSuccess).toBeVisible();
});
