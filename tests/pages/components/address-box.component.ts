import { expect, Locator } from '@playwright/test';
import { User } from '../../data/user';

// Mot khoi dia chi o trang Checkout (delivery hoac billing) - cung cau truc 8 dong <li>
export class AddressBox {
  readonly root: Locator;
  readonly heading: string;
  readonly lines: Locator;

  constructor(root: Locator, heading: string) {
    this.root = root;
    this.heading = heading;
    this.lines = root.getByRole('listitem');
  }

  async expectShowsUser(user: User) {
    // Kiem tra du 8 dong theo dung thu tu; toHaveText tu chuan hoa khoang trang/xuong dong
    await expect(this.lines).toHaveText([
      this.heading,
      // Dong ten co danh xung phia truoc (vd "Mr.") -> chi so phan ho ten o cuoi dong
      new RegExp(`${user.firstName}\\s+${user.lastName}$`),
      user.company,
      user.address1,
      user.address2,
      // city, state, zipcode nam chung 1 dong, ngan cach boi khoang trang/xuong dong
      new RegExp(`${user.city}\\s+${user.state}\\s+${user.zipcode}`),
      user.country,
      user.mobileNumber,
    ]);
  }
}
