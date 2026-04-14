import { test } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { SecurePage } from '../pages/SecurePage';
test.describe('Login ExpandTesting', () => {
test.afterEach(async ({ context }) => 
  await context.close() );
 

  test('successful login', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const securePage = new SecurePage(page);

    await loginPage.openLoginPage();
    await loginPage.login('practice', 'SuperSecretPassword!');
    await securePage.expectLoginSuccess();
    
  });

  test('invalid credentials', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.openLoginPage();
    await loginPage.login('wrongUser', 'wrongPass');
    await loginPage.expectError('invalid!');
  });

});