import { expect, Locator, Page } from '@playwright/test';
import { AddressBox } from './components/address-box.component';

export class CheckoutPage {
  readonly page: Page;
  readonly addressDetailsHeading: Locator;
  readonly reviewOrderHeading: Locator;
  readonly deliveryAddress: Locator;
  readonly reviewOrderTable: Locator;
  readonly commentInput: Locator;
  readonly placeOrderLink: Locator;
  readonly billingAddress: Locator;
  readonly deliveryAddressBox: AddressBox;
  readonly billingAddressBox: AddressBox;

  constructor(page: Page) {
    this.page = page;
    this.addressDetailsHeading = page.getByRole('heading', { name: 'Address Details' });
    this.reviewOrderHeading = page.getByRole('heading', { name: 'Review Your Order' });
    // CSS id: khoi dia chi giao hang khong co role/label/test id
    this.deliveryAddress = page.locator('#address_delivery');
    // CSS id: khoi dia chi hoa don khong co role/label/test id
    this.billingAddress = page.locator('#address_invoice');
    this.deliveryAddressBox = new AddressBox(this.deliveryAddress, 'Your delivery address');
    this.billingAddressBox = new AddressBox(this.billingAddress, 'Your billing address');
    // CSS id: bang review don hang khong co role/label/test id
    this.reviewOrderTable = page.locator('#cart_info');
    // CSS name: textarea comment khong co label/placeholder/test id
    this.commentInput = page.locator('textarea[name="message"]');
    this.placeOrderLink = page.getByRole('link', { name: 'Place Order' });
  }

  async expectOpened() {
    await expect(this.page).toHaveURL(/\/checkout$/);
    await expect(this.addressDetailsHeading).toBeVisible();
  }

  async expectAddressAndReviewShown() {
    await expect(this.addressDetailsHeading).toBeVisible();
    await expect(this.deliveryAddress).toBeVisible();
    await expect(this.reviewOrderHeading).toBeVisible();
    await expect(this.reviewOrderTable).toBeVisible();
  }

  async expectProductInReview(productName: string) {
    await expect(
      this.reviewOrderTable.getByRole('link', { name: productName, exact: true }),
    ).toBeVisible();
  }

  async fillComment(comment: string) {
    await this.commentInput.fill(comment);
  }

  async clickPlaceOrder() {
    await this.placeOrderLink.click();
  }
}
