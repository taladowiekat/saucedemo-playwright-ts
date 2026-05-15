import { test, expect } from '../fixtures/pageFixtures';
import { users } from '../test-data/users';

test.describe('Login Feature', () => {
  test.use({ storageState: { cookies: [], origins: [] } });

  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('should login successfully with valid standard user', async ({ loginPage, page }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.locator('[data-test="title"]')).toHaveText('Products');
  });

  test('should show error for locked out user', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectErrorContains('Sorry, this user has been locked out.');
  });

  test('should show error for invalid credentials', async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectErrorContains('Username and password do not match');
  });

  test('should show error when username and password are empty', async ({ loginPage }) => {
    await loginPage.login('', '');
    await loginPage.expectErrorContains('Username is required');
  });
});
