import { expect, Locator, Page } from '@playwright/test';
import { Card } from '../data/card';

export class PaymentPage {
  readonly page: Page;
  readonly nameOnCardInput: Locator;
  readonly cardNumberInput: Locator;
  readonly cvcInput: Locator;
  readonly expiryMonthInput: Locator;
  readonly expiryYearInput: Locator;
  readonly payButton: Locator;

  constructor(page: Page) {
    this.page = page;
    // getByTestId (data-qa): cac o nhap khong co label rieng
    this.nameOnCardInput = page.getByTestId('name-on-card');
    this.cardNumberInput = page.getByTestId('card-number');
    this.cvcInput = page.getByTestId('cvc');
    this.expiryMonthInput = page.getByTestId('expiry-month');
    this.expiryYearInput = page.getByTestId('expiry-year');
    this.payButton = page.getByRole('button', { name: 'Pay and Confirm Order' });
  }

  async expectOpened() {
    await expect(this.page).toHaveURL(/\/payment$/);
    await expect(this.nameOnCardInput).toBeVisible();
  }

  async fillCard(card: Card) {
    await this.nameOnCardInput.fill(card.nameOnCard);
    await this.cardNumberInput.fill(card.number);
    await this.cvcInput.fill(card.cvc);
    await this.expiryMonthInput.fill(card.expiryMonth);
    await this.expiryYearInput.fill(card.expiryYear);
  }

  async clickPay() {
    await this.payButton.click();
  }
}
