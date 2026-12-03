import { expect, Locator, Page } from '@playwright/test';

export class OrderPlacedPage {
  readonly page: Page;
  readonly title: Locator;
  readonly successMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('order-placed');
    // Doan van khong co role/label/test id -> getByText (text duy nhat tren trang)
    this.successMessage = page.getByText('Congratulations! Your order has been confirmed!');
  }

  async expectOpened() {
    await expect(this.page).toHaveURL(/\/payment_done\/\d+$/);
    await expect(this.title).toBeVisible();
  }

  async expectOrderPlaced(title: string) {
    // Text goc la "Order Placed!", CSS viet hoa -> so sanh khong phan biet hoa thuong
    await expect(this.title).toHaveText(title, { ignoreCase: true });
    await expect(this.successMessage).toBeVisible();
  }
}
