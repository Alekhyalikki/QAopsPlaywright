const {test,expect}=require('@playwright/test')

    test('Playwright new locators',async({page})=>
    {
        test.setTimeout(30000);
        const slowExpect=expect.configure({timeout:1000});
    await page.goto("https://rahulshettyacademy.com/angularpractice/");
    await page.locator("input[minlength='2']").fill("Alekhya");
    await page.locator("input[name='email']").fill("alekhy1a@gmail.com");
    await page.getByPlaceholder("Password").fill("alekhya2016");
    await page.getByLabel("Check me out if you Love IceCreams!").click();
    await page.getByLabel("Gender").selectOption("Female");
    await page.getByLabel("Employed").click();
    await page.getByRole("button",{name:'Submit'}).click();
    console.log(await page.getByText(" The Form has been submitted successfully!.").isVisible());
    await expect(page.getByText(" The Form has been submitted successfully!.")).toBeVisible({timeout:10000});
    await page.getByRole("link",{name:'Shop'}).click();
    slowExpect(page.locator(".my-4").first()).toBeVisible();
    await page.locator("app-card").filter({hasText:'Nokia Edge'}).getByRole("button",{name:'Add '}).click();
    //await page.pause();
    });
