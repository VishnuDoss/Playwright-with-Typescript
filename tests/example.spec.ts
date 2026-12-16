import { test, expect } from '../fixtures/LoginFixture';
import { DashboardPage } from '../pages/DashboardPage';

test('has title', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await page.waitForTimeout(10000);
});

test(' titles ', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await dashboard.clickOpenAccount();
  await page.waitForTimeout(10000);
});