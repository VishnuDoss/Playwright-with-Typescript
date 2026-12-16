import { test as base} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';

// Define the fixture types
type Fixture = {
  authenticatedPage: LoginPage;
};

export const test = base.extend<Fixture>({
  authenticatedPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    loginPage.navigate();
    loginPage.login(`${process.env.TEST_USER}`, `${process.env.TEST_PASSWORD}`);
    // 2. Pass the fixture to the test
    await use(loginPage);

    // 3. Teardown: Automatically log out after each test finishes
    const dashboard = new DashboardPage(page);
    await dashboard.clickLogout();
  },
});

export { expect } from '@playwright/test';