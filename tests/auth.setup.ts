import { test as setup, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

const authFile = 'playwright/.auth/user.json';

setup('authenticate', async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(`${process.env.TEST_USER}`, `${process.env.TEST_PASSWORD}`);

  // Wait until the page receives the cookies/tokens (e.g., redirect or dashboard element)
    //expect(page.locator('//*[text()="Account Services"]')).toBeVisible;

  // Save the storage state to disk
  await page.context().storageState({ path: authFile });
});