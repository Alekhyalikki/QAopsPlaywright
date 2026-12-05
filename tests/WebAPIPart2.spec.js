const {test,expect}=require('@playwright/test')
let webContext;

test.beforeAll(async({browser})=>
{
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
    const loginEmail=page.locator("[formcontrolname='userEmail']");
    await loginEmail.fill("alekhyajagillapuramm4@gmail.com");
    const loginPswd=page.locator("[formcontrolname='userPassword']");
    await loginPswd.fill("Alekhya@12345");
    const loginSubmit=page.locator("input#login");
    await loginSubmit.click();
    const titles=page.locator(".card-body b");
    await page.waitForLoadState("networkidle");
    await context.storageState({path:'state.json'});
    webContext=await browser.newContext({storageState:'state.json'});
}
)
    test('Browser playwright test',async()=>
    {
        const page=await webContext.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        const titles=page.locator(".card-body b");
        await page.waitForLoadState("networkidle");
        await page.locator(".card-body b").first().waitFor();
        console.log(await titles.allTextContents());
        const productList=page.locator(".card-body");
        const productName='ZARA COAT 3';
        const count=await titles.count();
        console.log(count);
        for(let i=0;i<count;++i)
            {
            if(await productList.nth(i).locator("b").textContent()===productName)
            {
                await productList.nth(i).locator("text= Add To Cart").click();
            break;
            }
        }
        const cartbtn=await page.locator("[routerlink*='cart']").click();
        await page.locator("div ul").first().waitFor();
        console.log(await page.locator("h3:has-text('ZARA COAT 3')").isVisible());
        await page.locator("text=Checkout").click();
        const countryDropDown=await page.locator("[placeholder='Select Country']");
        await countryDropDown.pressSequentially("ind");
        const dropdownOptions=await page.locator(".ta-results");
        await dropdownOptions.waitFor();
        const btnCount=await page.locator("[type='button']").count();
        for(let i=0;i<btnCount;++i)
        {
            const text=await page.locator("[type='button']").nth(i).textContent();
                        if(text===' India')
                        {
                            await page.locator("[type='button']").nth(i).click();
                            break;
                        }
        }
        await expect(page.locator("label[type='text']")).toHaveText("alekhyajagillapuramm4@gmail.com");
        await page.locator(".action__submit ").click();
        expect(page.locator(".hero-primary")).toHaveText("Thankyou for the order.");
        const orderId=await page.locator(".em-spacer-1 .ng-star-inserted").textContent();
        console.log(orderId);
        await page.locator("button[routerlink='/dashboard/myorders']").click();
        await page.locator("tbody").waitFor();
   const rows = await page.locator("tbody tr");
 
 
   for (let i = 0; i < await rows.count(); ++i) {
      const rowOrderId = await rows.nth(i).locator("th").textContent();
      if (orderId.includes(rowOrderId)) {
         await rows.nth(i).locator("button").first().click();
         break;
      }
   }
   const orderIdDetails = await page.locator(".col-text").textContent();
   expect(orderId.includes(orderIdDetails)).toBeTruthy();
 });

 test('Browser playwright test2',async()=>
    {
        const page=await webContext.newPage();
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        const titles=page.locator(".card-body b");
        await page.waitForLoadState("networkidle");
        await page.locator(".card-body b").first().waitFor();
        console.log(await titles.allTextContents());
        const productList=page.locator(".card-body");
        const productName='ZARA COAT 3';
        const count=await titles.count();
        console.log(count);
        for(let i=0;i<count;++i)
            {
            if(await productList.nth(i).locator("b").textContent()===productName)
            {
                await productList.nth(i).locator("text= Add To Cart").click();
            break;
            }
        }
        const cartbtn=await page.locator("[routerlink*='cart']").click();
        await page.locator("div ul").first().waitFor();
        console.log(await page.locator("h3:has-text('ZARA COAT 3')").isVisible());
        await page.locator("text=Checkout").click();
 });