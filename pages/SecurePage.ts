import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class SecurePage extends BasePage {
  readonly successAlert = this.page.locator('.alert-success');
  readonly logoutButton = this.page.getByRole('link', { name: /logout/i });

  constructor(page: Page) {
    super(page);
  }

  async expectLoginSuccess() {
    await expect(this.successAlert).toContainText('You logged into a secure area');
  }

  async logout() {
    await this.logoutButton.click();
  }
}