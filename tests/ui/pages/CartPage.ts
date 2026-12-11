import type { Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  itemNames(): Promise<string[]> {
    return this.page.getByTestId('inventory-item-name').allInnerTexts();
  }

  async removeItem(name: string): Promise<void> {
    await this.page
      .getByTestId('inventory-item')
      .filter({ hasText: name })
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async checkout(): Promise<void> {
    await this.page.getByTestId('checkout').click();
  }

  async continueShopping(): Promise<void> {
    await this.page.getByTestId('continue-shopping').click();
  }
}
