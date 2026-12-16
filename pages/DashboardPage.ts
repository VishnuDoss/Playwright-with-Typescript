import { expect, Locator, Page } from "@playwright/test"

export class DashboardPage{

  private readonly page: Page;
  private readonly accountServices: Locator;
  private readonly openAccount: Locator;
  private readonly accountOverview: Locator;
  private readonly transferFund: Locator;
  private readonly billPay: Locator;
  private readonly findTransactions: Locator;
  private readonly logout: Locator;
  private readonly requestLoan: Locator;
    constructor(page:Page){
        this.page=page;
        this.accountServices=page.locator('//*[text()="Account Services"]');
        this.openAccount=page.locator('//*[text()="Open New Account"]');
        this.accountOverview=page.locator('//*[text()="Accounts Overview"]');
        this.transferFund=page.locator('//*[text()="Transfer Funds"]');
        this.billPay=page.locator('//*[text()="Bill Pay"]');
        this.findTransactions=page.locator('//*[text()="Find Transactions"]');
        this.logout=page.locator('//*[text()="Log Out"]');
        this.requestLoan=page.locator('//*[text()="Request Loan"]');

    }

    async clickOpenAccount() {
        await this.openAccount.click();
    }
    async clickAccountOverview() {
        await this.accountOverview.click();
    }
    async clickTransferFund() {
        await this.transferFund.click();
    }
    async clickBillPay() {
        await this.billPay.click();
    }
    async clickFindTransactions() {
        await this.findTransactions.click();
    }
    async clickLogout() {
        await this.logout.click();
    }
    async clickRequestLoan() {
        await this.requestLoan.click();
    }
    async isAccountServicesVisible() {
        await expect(this.accountServices).toBeVisible();
    }
}
