import { expect, test } from '@playwright/test';

test('landing page loads and shows the login form', async ({ page }) => {
  await page.goto('/');

  await expect(page).toHaveTitle('Swag Labs');
  await expect(page.getByTestId('username')).toBeVisible();
  await expect(page.getByTestId('password')).toBeVisible();
  await expect(page.getByTestId('login-button')).toBeVisible();
});
