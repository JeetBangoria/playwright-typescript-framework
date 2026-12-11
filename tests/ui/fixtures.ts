import { test as base } from '@playwright/test';

import { InventoryPage } from './pages/InventoryPage';
import { LoginPage } from './pages/LoginPage';
import { PASSWORD, users } from './test-data';

type UiFixtures = {
  loginPage: LoginPage;
  /** Inventory page of an already authenticated standard user. */
  inventoryPage: InventoryPage;
};

export const test = base.extend<UiFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  inventoryPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    await loginPage.login(users.standard, PASSWORD);
    await use(new InventoryPage(page));
  },
});

export { expect } from '@playwright/test';
