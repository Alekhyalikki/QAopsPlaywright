const {test,expect}=require('@playwright/test')

    test('Browser playwright test',async({browser})=>
    {
        const context=await browser.newContext();
        const page=await context.newPage();
        await page.goto("https://rahulshettyacademy.com/AutomationPractice/");
        await page.goto("https://rahulshettyacademy.com/client/#/auth/login");
        await page.goBack();
        const isVisible=await page.locator("#displayed-text").isVisible();
        console.log("Is visible",isVisible);
        await expect(page.locator("#displayed-text")).toBeVisible();
        await page.screenshot({path:'screenshot5.png'})
        await page.locator("#displayed-text").screenshot({path:'screenshot6.png'});
        await page.locator("#hide-textbox").click();
        const isHidden=await page.locator("#displayed-text").isHidden();
        await expect(page.locator("#displayed-text")).toBeHidden();
        console.log("Is hidden",isHidden);
        //await page.pause();
        //page.on('dialog',dialog=>dialog.accept());
        page.on('dialog', async dialog => {
        console.log("Popup appeared!");
        console.log("Popup type:", dialog.type());
        console.log("Popup message:", dialog.message());

        await dialog.accept();

        console.log("Popup accepted successfully!");
        });

        await page.locator("#confirmbtn").click();
        await page.locator("#mousehover").hover();
        const iframepage= await page.frameLocator("#courses-iframe");
        await iframepage.locator("li a[href='lifetime-access']:visible").click();
        const text=await iframepage.locator(".text h2").textContent();
        console.log(text.split(" ")[1]);
        //await page.pause();

    });
