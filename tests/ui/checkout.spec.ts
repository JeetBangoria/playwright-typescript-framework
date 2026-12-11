import { expect, test } from './fixtures';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';

test.describe('checkout', () => {
  test('end-to-end purchase with consistent totals', async ({ inventoryPage, page }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();

    const cart = new CartPage(page);
    await cart.checkout();
    await expect(page).toHaveURL(/checkout-step-one\.html/);

    const checkout = new CheckoutPage(page);
    await checkout.fillCustomerInfo('Jeet', 'Bangoria', '560001');
    await expect(page).toHaveURL(/checkout-step-two\.html/);

    const { itemTotal, tax, total } = await checkout.summaryValues();
    expect(itemTotal).toBeCloseTo(29.99, 2);
    expect(total).toBeCloseTo(itemTotal + tax, 2);

    await checkout.finish();
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkout.confirmationHeader).toHaveText('Thank you for your order!');

    await checkout.backHome();
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.cartBadge).toBeHidden();
  });

  test('missing postal code blocks the checkout', async ({ inventoryPage, page }) => {
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.openCart();

    const cart = new CartPage(page);
    await cart.checkout();

    const checkout = new CheckoutPage(page);
    await checkout.fillCustomerInfo('Jeet', 'Bangoria', '');

    await expect(page.getByTestId('error')).toHaveText(/Postal Code is required/);
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});
