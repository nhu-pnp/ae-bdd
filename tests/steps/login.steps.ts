import { APIRequestContext, expect, Page } from '@playwright/test';
import { createUser } from '../data/user';
import { Header } from '../pages/components/header.components';
import { SignupLoginPage } from '../pages/signup-login.page';
import { createAccountViaApi } from '../support/account-api';
import { Given, Then, When } from '../support/bdd';
import { currentUser, world } from '../support/world';

// TC-154: tao account qua API lam dieu kien tien quyet; push vao accountsToDelete ngay khi tao
Given('a registered account exists', async ({ request }) => {
  const user = createUser();
  world.user = user;
  world.accountsToDelete.push(user);
  await createAccountViaApi(request, user);
});

When(
  'user enters the registered email and correct password in the login form',
  async ({ page }) => {
    const user = currentUser();
    await new SignupLoginPage(page).fillLogin(user.email, user.password);
  },
);

// TC-158: email moi tao ngau nhien nen chac chan chua dang ky;
// khong tao account tren server -> khong push vao accountsToDelete
When('user enters an unregistered email and any password in the login form', async ({ page }) => {
  const user = createUser();
  await new SignupLoginPage(page).fillLogin(user.email, user.password);
});

When('user clicks the Login button', async ({ page }) => {
  await new SignupLoginPage(page).clickLogin();
});

Then('the login error {string} is displayed', async ({ page }, message: string) => {
  await expect(new SignupLoginPage(page).loginError).toHaveText(message);
});

Then('user is not logged in', async ({ page }) => {
  await new Header(page).expectLoggedOut();
});

// TC-198: tao account qua API roi dang nhap qua UI; push vao accountsToDelete ngay khi tao
// TC-198, TC-202: tao account qua API (co day du dia chi tu createUser) roi dang nhap qua UI;
// push vao accountsToDelete ngay khi tao
async function registerAndLogin(page: Page, request: APIRequestContext) {
  const user = createUser();
  world.user = user;
  world.accountsToDelete.push(user);
  await createAccountViaApi(request, user);

  const loginPage = new SignupLoginPage(page);
  await loginPage.open();
  await loginPage.fillLogin(user.email, user.password);
  await loginPage.clickLogin();
  await new Header(page).expectLoggedInAs(user.name);
}

Given('a registered user is logged in', async ({ page, request }) => {
  await registerAndLogin(page, request);
});

Given('a registered user with a known address is logged in', async ({ page, request }) => {
  await registerAndLogin(page, request);
});
