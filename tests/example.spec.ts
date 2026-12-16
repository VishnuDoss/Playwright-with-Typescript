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

test('title one two three four',async({page})=>{

  page.goto('/parabank/overview.htm');

  const dashboard = new DashboardPage(page);
  await dashboard.isAccountServicesVisible();
  await dashboard.clickOpenAccount();
  await dashboard.clickAccountOverview();
  await page.route('https://parabank.parasoft.com/parabank/services_proxy/bank/accounts/15120', async (route) => {
  const response = await route.fetch();
  const json = await response.json();
  json.push({"id":12345,"customerId":11111,"type":"CHECKING","balance":111.11});
  await route.fulfill({ response, json });
});
  await page.locator('text=15120').click();
  await page.waitForTimeout(10000);

})