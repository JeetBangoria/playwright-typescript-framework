import { expect, test } from './fixtures';
import { CartPage } from './pages/CartPage';

test.describe('cart', () => {
  test('cart shows exactly the items added to it', async ({ inventoryPage, page }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bolt T-Shirt');
    await inventoryPage.openCart();

    await expect(page).toHaveURL(/cart\.html/);
    const cart = new CartPage(page);
    expect(await cart.itemNames()).toEqual(['Sauce Labs Backpack', 'Sauce Labs Bolt T-Shirt']);
  });

  test('removing an item in the cart empties the badge', async ({ inventoryPage, page }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();

    const cart = new CartPage(page);
    await cart.removeItem('Sauce Labs Backpack');

    expect(await cart.itemNames()).toHaveLength(0);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('continue shopping returns to the inventory', async ({ inventoryPage, page }) => {
    await inventoryPage.openCart();

    const cart = new CartPage(page);
    await cart.continueShopping();

    await expect(page).toHaveURL(/inventory\.html/);
  });
});
