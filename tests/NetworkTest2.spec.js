const { test, expect } = require('@playwright/test');
test('security playwright test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const loginEmail = page.locator("[formcontrolname='userEmail']");
    await loginEmail.fill("alekhyajagillapuramm4@gmail.com");
    const loginPswd = page.locator("[formcontrolname='userPassword']");
    await loginPswd.fill("Alekhya@12345");
    const loginSubmit = page.locator("input#login");
    await loginSubmit.click();
    const titles = page.locator(".card-body b");
    await page.waitForLoadState("networkidle");
    await page.route("https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=*",
        route => route.continue({ url: "https://rahulshettyacademy.com/api/ecom/order/get-orders-details?id=6aef537976T4341c4c09a7d9" }))
    await page.locator("button[routerlink='/dashboard/myorders']").click();
    await page.locator("tbody").waitFor();
    await page.locator(".btn-primary").first().click();
    //await page.pause();
});