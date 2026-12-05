const {test,expect}=require('@playwright/test')
test('PractiseTest1',async({page})=>
{
    await page.goto("https://www.google.com/");
    console.log(await page.title());
    await expect (page).toHaveTitle("Google");
});