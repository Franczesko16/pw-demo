import { expect, Page } from '@playwright/test';
import { BasePage } from './BasePage';

export class LoginPage extends BasePage {
  // locatory
  readonly usernameInput = this.page.getByRole('textbox', { name: /username/i });
  readonly passwordInput = this.page.getByRole('textbox', { name: /password/i });
  readonly loginButton = this.page.getByRole('button', { name: /login/i });
  readonly errorMessage = this.page.locator('.alert-danger');

  constructor(page: Page) {
    super(page);
  }

  async openLoginPage() {
    await this.open('/login');
  }

  async login(username: string, password: string) {
    await this.usernameInput.fill(username);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

  async expectError(message: string) {
    await expect(this.errorMessage).toContainText(message);
  }
}