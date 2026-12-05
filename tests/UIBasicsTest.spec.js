const { test,expect }=require('@playwright/test');

//test.describe.configure({mode:'parallel'});
test('Browser context playwright test',async ({browser})=>
{
    
    const context=await browser.newContext();
    const page=await context.newPage();
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        console.log(await page.title());
        //await expect(page).toHaveTitle('Pinterest - India');
        const userName=page.locator("#username");
        const password=page.locator("#password");
        const submit=page.locator("#signInBtn");
        const error=page.locator("[style*='block']");
        await userName.fill("rahulshetty");
        await password.fill("learn");
        await submit.click();
        console.log(await error.textContent());
        await expect(page.locator("[style*='block']")).toContainText("Incorrect");

        await userName.fill("");
        await userName.fill("rahulshettyacademy");
        await password.fill("");
        await password.fill("Learning@830$3mK2");
        await submit.click();
        const productList=page.locator(".card-body a");
       //console.log(await productList.first().textContent()); 
       // console.log(await productList.last().textContent()); 
       // console.log(await productList.nth(1).textContent()); 
       // console.log(await productList.nth(2).textContent());
       await expect(productList.first()).toBeVisible();
       console.log(await productList.allTextContents());
});

test('Page playwright test1',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/interview-questions");
    console.log(await page.title());
    await expect(page).toHaveTitle('QA Automation Interview Questions by Tool — Playwright, Selenium & More');
});

test('Page playwright test2',async ({page})=>
{
    await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
    const userName=page.locator("#username");
        const password=page.locator("#password");
        const submit=page.locator("#signInBtn");
        const user=page.locator("[value='user']");
        const okaybtn=page.locator("#okayBtn");
        const termsCheckBox=page.locator("#terms");
        const blinkText1=page.locator("[href*='documents-request']");
        const blinkText2=page.locator("[href*='job-ready']");
        await userName.fill("rahulshettyacademy");
        await password.fill("Learning@830$3mK2");
        await user.check();
        console.log(await user.isChecked());
        await okaybtn.click();
        await termsCheckBox.check();
        await termsCheckBox.uncheck();
        //await submit.click();
        await expect(blinkText1).toHaveAttribute("class","blinkingText");
       // await blinkText1.click();
        await blinkText2.first().click();});

        //await page.pause();

    test("Child browser handling", async ({browser})=>
    {
        const context=await browser.newContext();
        const page=await context.newPage();
        await page.goto("https://rahulshettyacademy.com/loginpagePractise/");
        const blinkText1=page.locator("[href*='documents-request']");
        console.log(await blinkText1.textContent());


        const [newPage]=await Promise.all
        ([
            context.waitForEvent('page'),
            blinkText1.click()
        ]);
            const text=newPage.locator("[class*='red']");
            const email=await text.textContent();
            console.log(email);
            const arrayText=email.split("@");
            const domain=arrayText[1].split(" ")[0];
            //console.log(domain);

            const userName=page.locator("#username");
        const password=page.locator("#password");
        const submit=page.locator("#signInBtn");
        const user=page.locator("[value='user']");
        const okaybtn=page.locator("#okayBtn");
        const termsCheckBox=page.locator("#terms");
        await userName.fill(domain);
        await password.fill("Learning@830$3mK2");
        await user.click();
        await okaybtn.click();
        await termsCheckBox.click();
        await submit.click();
        console.log(await userName.inputValue());
        //await page.pause();
        
    });