import { Then, When } from '../support/bdd';
import { createTestCard } from '../data/card';
import { CartPage } from '../pages/cart.page';
import { CheckoutPage } from '../pages/checkout.page';
import { OrderPlacedPage } from '../pages/order-placed.page';
import { PaymentPage } from '../pages/payment.page';
import { currentUser } from '../support/world';

// TC-198: dat hang; account tao o "a registered user is logged in" (login.steps.ts) da nam trong accountsToDelete
const ORDER_COMMENT = 'Please deliver during office hours';

When('user opens the Cart page and clicks Proceed To Checkout', async ({ page }) => {
  const cart = new CartPage(page);
  await cart.open();
  await cart.proceedToCheckout();
  await new CheckoutPage(page).expectOpened();
});

Then('Address Details and Review Your Order are displayed', async ({ page }) => {
  await new CheckoutPage(page).expectAddressAndReviewShown();
});

Then('Review Your Order contains {string}', async ({ page }, productName: string) => {
  await new CheckoutPage(page).expectProductInReview(productName);
});

When('user enters a comment and clicks Place Order', async ({ page }) => {
  const checkout = new CheckoutPage(page);
  await checkout.fillComment(ORDER_COMMENT);
  await checkout.clickPlaceOrder();
  await new PaymentPage(page).expectOpened();
});

When(
  'user enters Name on Card, Card Number, CVC, Expiration month and year with test data',
  async ({ page }) => {
    await new PaymentPage(page).fillCard(createTestCard());
  },
);

When('user clicks Pay and Confirm Order', async ({ page }) => {
  await new PaymentPage(page).clickPay();
});

Then('{string} and the order success message are displayed', async ({ page }, title: string) => {
  const orderPlaced = new OrderPlacedPage(page);
  await orderPlaced.expectOpened();
  await orderPlaced.expectOrderPlaced(title);
});
// TC-202: so dia chi o trang Checkout voi user da tao o buoc login (world.user)
Then(
  'Your delivery address shows the name, company, address, city, state, zipcode, country and mobile number used at registration',
  async ({ page }) => {
    await new CheckoutPage(page).deliveryAddressBox.expectShowsUser(currentUser());
  },
);

Then('Your billing address shows the same information', async ({ page }) => {
  await new CheckoutPage(page).billingAddressBox.expectShowsUser(currentUser());
});
