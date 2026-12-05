import { Locator,Page,expect } from "@playwright/test";
export class CheckoutPage {
    checkoutBtn:Locator;
    countrySelect:Locator;
    results:Locator;
    btnSelect:Locator;
    emailText:Locator;
    submit:Locator;
    page: Page;
    constructor(page:Page) {
        this.page = page;
        this.checkoutBtn = page.locator("text=Checkout");
        this.countrySelect = page.locator("[placeholder='Select Country']");
        this.results = page.locator(".ta-results");
        this.btnSelect = page.locator("[type='button']");
        this.emailText = page.locator("label[type='text']");
        this.submit = page.locator(".action__submit ");

    }

    async checkoutProduct(userEmail:string,productName: string) {
        console.log(await this.page.locator("h3:has-text('${data.productName}')").isVisible());
        await this.checkoutBtn.click({ timeout: 30000 });
        const countryDropDown = this.countrySelect;
        await countryDropDown.pressSequentially("ind");
        const dropdownOptions = this.results;
        await dropdownOptions.waitFor();
        const btnCount = await this.btnSelect.count();
        for (let i = 0; i < btnCount; ++i) {
            const text = await this.btnSelect.nth(i).textContent();
            if (text === ' India') {
                await this.btnSelect.nth(i).click();
                break;
            }}

            await expect(this.emailText).toHaveText(userEmail);
        }

    async submitProduct()
        {
            await this.submit.click();
        }

    }

