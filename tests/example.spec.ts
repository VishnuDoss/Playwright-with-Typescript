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

test('has title2', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await page.waitForTimeout(10000);
});

test(' titles3 ', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await dashboard.clickOpenAccount();
  await page.waitForTimeout(10000);
});
test('has title4', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await page.waitForTimeout(10000);
});

test(' titles 5', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await dashboard.clickOpenAccount();
  await page.waitForTimeout(10000);
});

test('has title7', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await page.waitForTimeout(10000);
});

test(' titles 6', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await dashboard.clickOpenAccount();
  await page.waitForTimeout(10000);
});
test('has title8', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await page.waitForTimeout(10000);
});

test(' titles 9', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await dashboard.clickOpenAccount();
  await page.waitForTimeout(10000);
});
test(' titles 10', async ({ page }) => {
  page.goto('/parabank/overview.htm');
  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await dashboard.clickOpenAccount();
  await page.waitForTimeout(10000);
});