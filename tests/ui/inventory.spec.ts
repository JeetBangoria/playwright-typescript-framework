import { expect, test } from './fixtures';

test.describe('inventory', () => {
  test('catalog lists six products', async ({ inventoryPage }) => {
    const names = await inventoryPage.itemNames();

    expect(names).toHaveLength(6);
    expect(names).toContain('Sauce Labs Backpack');
  });

  test('sorting by price low-to-high orders the catalog ascending', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');

    const prices = await inventoryPage.itemPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sorting by name Z-to-A orders the catalog descending', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('za');

    const names = await inventoryPage.itemNames();
    expect(names).toEqual([...names].sort((a, b) => b.localeCompare(a)));
  });

  test('adding items increments the cart badge, removing decrements it', async ({
    inventoryPage,
  }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.removeFromCart('Sauce Labs Backpack');
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
