import {Locator,Page} from '@playwright/test';
export class LoginPage {
    userName:Locator;
    password:Locator;
    login:Locator;
    page: Page;

    constructor(page: Page) {
        this.page=page;
        this.userName = page.locator("[formcontrolname='userEmail']");
        this.password = page.locator("[formcontrolname='userPassword']");
        this.login = page.locator("input#login");
    }

    async goTo() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }
    async validLogin(userName:string, password:string) {
        await this.userName.fill(userName);
        await this.password.fill(password);
        await this.login.click();
        await this.page.waitForLoadState("networkidle");
    }
}
