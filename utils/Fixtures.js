const base = require('@playwright/test');
const { APiUtils } = require('../utils/APiUtils');
const { request } = require('@playwright/test');
const loginPayLoad = { userEmail: "alekhyajagillapuramm4@gmail.com", userPassword: "Alekhya@12345" };
const orderPayLoad = { orders: [{ country: "Cuba", productOrderedId: "6960ea76c941646b7a8b3dd5" }] };
let response;
exports.customTest = base.test.extend(
    {
        authenticatedPage: async ({ page }, use) => {
            await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
            const loginEmail = page.locator("[formcontrolname='userEmail']");
            await loginEmail.fill("alekhyajagillapuramm4@gmail.com");
            const loginPswd = page.locator("[formcontrolname='userPassword']");
            await loginPswd.fill("Alekhya@12345");
            const loginSubmit = page.locator("input#login");
            await loginSubmit.click();
            const titles = page.locator(".card-body b");
            await page.waitForLoadState("networkidle");
            await use(page);
        },
        createOrder: async ({ }, use) => {
            const apiContext = await request.newContext();
            const apiUtils = new APiUtils(apiContext, loginPayLoad);
            response = await apiUtils.createOrder(orderPayLoad);
            await use(response);
        },
        testDataForOrder:
        {
            productName:'ADIDAS ORIGINAL'
        }
    }
);