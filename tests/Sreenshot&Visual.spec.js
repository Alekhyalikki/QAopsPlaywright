const { test, expect } = require('@playwright/test')

test('Browser playwright test', async ({ browser }) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    await page.goBack();
    const isVisible = await page.locator("#displayed-text").isVisible();
    console.log("Is visible", isVisible);
    await expect(page.locator("#displayed-text")).toBeVisible();
    await page.screenshot({ path: 'screenshot7.png' })
    await page.locator("#displayed-text").screenshot({ path: 'screenshot8.png' });
});
test('Visual testing',async({page})=>
{
    await page.goto("https://www.rapido.bike/Home");
    expect(await page.screenshot()).toMatchSnapshot('rapido.png');
});