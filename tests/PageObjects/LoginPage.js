class LoginPage {
    constructor(page) {
        this.page=page;
        this.userName = page.locator("[formcontrolname='userEmail']");
        this.password = page.locator("[formcontrolname='userPassword']");
        this.login = page.locator("input#login");
    }

    async goTo() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    }
    async validLogin(userName, password) {
        await this.userName.fill(userName);
        await this.password.fill(password);
        await this.login.click();
        await this.page.waitForLoadState("networkidle");
    }
}
module.exports = { LoginPage };