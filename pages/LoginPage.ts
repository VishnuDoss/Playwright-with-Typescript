import {Locator, Page} from  '@playwright/test';

export class LoginPage {
private readonly page: Page;
  private readonly username: Locator;
  private readonly password: Locator;
  private readonly loginButton: Locator;
    constructor(page:Page){
        this.page=page;
        this.username=page.locator("//*[@name='username']")
        this.password=page.locator("//*[@name='password']")
        this.loginButton=page.locator("text=Log In");
        
    }
    
    async navigate() {
        await this.page.goto('/parabank/index.htm');
    }

    async login(username: string, password: string) {
        await this.username.fill(username);
        await this.password.fill(password);
        await this.loginButton.click();
    }
}
