import { test } from '../fixtures/pageFixtures';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';
const onesie = 'Sauce Labs Onesie';

test.describe('Remove from Cart Feature', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.expectLoaded();
  });

  test('should add one item, verify it, remove it, then verify cart is empty', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(backpack);
    await inventoryPage.expectCartBadgeCount(1);
    await inventoryPage.openCart();

    await cartPage.expectProductInCart(backpack);
    await cartPage.expectCartItemCount(1);
    await cartPage.removeProduct(backpack);
    await cartPage.expectProductNotInCart(backpack);
    await cartPage.expectCartItemCount(0);
  });

  test('should add multiple items, remove one by one, and verify cart status', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductsToCart([backpack, bikeLight, onesie]);
    await inventoryPage.expectCartBadgeCount(3);
    await inventoryPage.openCart();

    await cartPage.expectCartItemCount(3);
    await cartPage.removeProduct(bikeLight);
    await cartPage.expectProductNotInCart(bikeLight);
    await cartPage.expectProductInCart(backpack);
    await cartPage.expectProductInCart(onesie);
    await cartPage.expectCartItemCount(2);

    await cartPage.removeProduct(backpack);
    await cartPage.expectCartItemCount(1);
    await cartPage.expectProductInCart(onesie);

    await cartPage.removeProduct(onesie);
    await cartPage.expectCartItemCount(0);
  });
});
