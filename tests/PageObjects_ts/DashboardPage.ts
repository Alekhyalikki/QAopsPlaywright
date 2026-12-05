import { Locator,Page } from "@playwright/test";

export class DashboardPage {
titles:Locator;
productList:Locator;
cartButton:Locator;
page: Page;

    constructor(page: Page) {
        this.page=page;
        this.titles = page.locator(".card-body b");
        this.productList = page.locator(".card-body");
        this.cartButton = page.locator("[routerlink*='cart']");

    }


    async searchProductAddCart(productName:string) {
        await this.titles.first().waitFor();
        console.log(await this.titles.allTextContents());
        const count = await this.titles.count();
        console.log(count);
        for (let i = 0; i < count; ++i) {
            if (await this.productList.nth(i).locator("b").textContent() === productName) {
                await this.productList.nth(i).locator("text= Add To Cart").click();
                break;
            }
        }
    }

    async navigateToCart() {
        await this.cartButton.click();
        await this.page.locator("div ul").first().waitFor();
    }
}
