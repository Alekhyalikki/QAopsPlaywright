const { test, expect } = require('@playwright/test');
const { request } = require('node:http');
test('security playwright test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.route('**/*.css',route=>route.abort());
    await page.on('request',request=>console.log(request.url()));
    await page.on('response',response=>console.log(response.url(),response.status()));
    await page.route('**/*.{png,jpg,jpeg}', route => route.abort());
    const loginEmail = page.locator("[formcontrolname='userEmail']");
    await loginEmail.fill("alekhyajagillapuramm4@gmail.com");
    const loginPswd = page.locator("[formcontrolname='userPassword']");
    await loginPswd.fill("Alekhya@12345");
    const loginSubmit = page.locator("input#login");
    await loginSubmit.click();
    //await page.pause();
});