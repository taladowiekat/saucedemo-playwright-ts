import { test } from '../fixtures/pageFixtures';
import { checkoutUser } from '../test-data/users';

const backpack = 'Sauce Labs Backpack';
const bikeLight = 'Sauce Labs Bike Light';
const fleeceJacket = 'Sauce Labs Fleece Jacket';

test.describe('Checkout Feature', () => {
  test.beforeEach(async ({ inventoryPage }) => {
    await inventoryPage.goto();
    await inventoryPage.expectLoaded();
  });

  test('should checkout successfully with one item', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addProductToCart(backpack);
    await inventoryPage.openCart();
    await cartPage.expectProductInCart(backpack);
    await cartPage.checkout();

    await checkoutPage.fillCustomerInfo(checkoutUser.firstName, checkoutUser.lastName, checkoutUser.postalCode);
    await checkoutPage.expectOverviewLoaded();
    await checkoutPage.expectOverviewItemCount(1);
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });

  test('should checkout successfully with multiple items', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.addProductsToCart([backpack, bikeLight, fleeceJacket]);
    await inventoryPage.openCart();
    await cartPage.expectCartItemCount(3);
    await cartPage.checkout();

    await checkoutPage.fillCustomerInfo(checkoutUser.firstName, checkoutUser.lastName, checkoutUser.postalCode);
    await checkoutPage.expectOverviewLoaded();
    await checkoutPage.expectOverviewItemCount(3);
    await checkoutPage.finishOrder();
    await checkoutPage.expectOrderComplete();
  });
});
