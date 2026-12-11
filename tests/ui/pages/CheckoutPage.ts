import type { Locator, Page } from '@playwright/test';

export class CheckoutPage {
  readonly confirmationHeader: Locator;

  constructor(private readonly page: Page) {
    this.confirmationHeader = page.getByTestId('complete-header');
  }

  async fillCustomerInfo(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await this.page.getByTestId('firstName').fill(firstName);
    await this.page.getByTestId('lastName').fill(lastName);
    await this.page.getByTestId('postalCode').fill(postalCode);
    await this.page.getByTestId('continue').click();
  }

  async summaryValues(): Promise<{ itemTotal: number; tax: number; total: number }> {
    const read = async (testId: string): Promise<number> => {
      const text = await this.page.getByTestId(testId).innerText();
      return parseFloat(text.replace(/[^0-9.]/g, ''));
    };
    return {
      itemTotal: await read('subtotal-label'),
      tax: await read('tax-label'),
      total: await read('total-label'),
    };
  }

  async finish(): Promise<void> {
    await this.page.getByTestId('finish').click();
  }

  async backHome(): Promise<void> {
    await this.page.getByTestId('back-to-products').click();
  }
}
