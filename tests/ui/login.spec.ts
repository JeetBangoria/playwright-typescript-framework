import { expect, test } from './fixtures';
import { PASSWORD, users } from './test-data';

test.describe('login', () => {
  test('standard user logs in and lands on the inventory page', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(users.standard, PASSWORD);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(page.getByTestId('inventory-container')).toBeVisible();
  });

  test('locked-out user is rejected with an explanatory error', async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(users.lockedOut, PASSWORD);

    await expect(loginPage.errorMessage).toHaveText(/user has been locked out/);
    await expect(page).toHaveURL('/');
  });

  test('wrong password is rejected', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login(users.standard, 'not-the-password');

    await expect(loginPage.errorMessage).toHaveText(
      /Username and password do not match any user in this service/,
    );
  });

  test('submitting empty fields asks for a username first', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('', '');

    await expect(loginPage.errorMessage).toHaveText(/Username is required/);
  });
});
