const { Given, When, Then, setDefaultTimeout } = require('@cucumber/cucumber')
const { POManager } = require("../../tests/PageObjects/POManager");
const { expect } = require('@playwright/test');
const { chromium } = require('@playwright/test');
setDefaultTimeout(60 * 1000);


Given('I login to the website with user credentials {string} and {string}', async function (userEmail, password) {
    const loginPage = this.poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(userEmail, password);
    this.userEmail = userEmail;
});

When('I select {string} product and add it to the cart', async function (productName) {
    this.productName = productName;
    const dashboardPage = this.poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(productName);
    await dashboardPage.navigateToCart();
});

When('I enter all the required details and checkout the product', async function () {
    const checkoutPage = this.poManager.getCheckoutPage();
    await checkoutPage.checkoutProduct(this.userEmail, this.productName);
    await checkoutPage.submitProduct();
});

Then('the product must be placed and visible on the order history page', async function () {
    const thankYouPage = this.poManager.getThankYouPage();
    await thankYouPage.checkOrderDetails();
});

Given('Login to an Ecommerce2 website and login with {string} and {string}', async function (userName, password) {
    await this.page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    console.log(await this.page.title());
    const submit = this.page.locator("#signInBtn");
    await this.page.locator("#username").fill(userName);
    await this.page.locator("#password").fill(password);
    await submit.click();
});

When('Verify Incorrect user details error message must be displayed', async function () {
    const error = this.page.locator("[style*='block']");
    console.log(await error.textContent());
    await expect(this.page.locator("[style*='block']")).toContainText("Incorrect");
});

