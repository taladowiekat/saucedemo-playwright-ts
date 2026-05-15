import { test } from '../fixtures/pageFixtures';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';
const boltTShirt = 'Sauce Labs Bolt T-Shirt';

test.describe('Add to Cart Feature', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.expectLoaded();
  });

  test('should add one item and verify it in the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductToCart(backpack);
    await inventoryPage.expectCartBadgeCount(1);

    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    await cartPage.expectProductInCart(backpack);
    await cartPage.expectCartItemCount(1);
  });

  test('should add multiple items and verify them in the cart', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addProductsToCart([backpack, bikeLight, boltTShirt]);
    await inventoryPage.expectCartBadgeCount(3);

    await inventoryPage.openCart();
    await cartPage.expectLoaded();
    await cartPage.expectProductInCart(backpack);
    await cartPage.expectProductInCart(bikeLight);
    await cartPage.expectProductInCart(boltTShirt);
    await cartPage.expectCartItemCount(3);
  });
});
