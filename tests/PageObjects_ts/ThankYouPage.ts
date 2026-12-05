import { expect,Locator,Page } from "@playwright/test";
export class ThankYouPage {
    heading:Locator;
    orderID:Locator;
    myOrdersBtn:Locator;
    page1:Locator;
    page2:Locator;
    textCompare:Locator;
    page:Page;
    constructor(page:Page) {
        this.page = page;
        this.heading = page.locator(".hero-primary");
        this.orderID = page.locator(".em-spacer-1 .ng-star-inserted");
        this.myOrdersBtn = page.locator("button[routerlink='/dashboard/myorders']");
        this.page1 = page.locator("tbody");
        this.page2 = page.locator("tbody tr");
        this.textCompare = page.locator(".col-text");
    }

    async checkOrderDetails() {
        await expect(this.heading).toHaveText("Thankyou for the order.");
        const orderId = (await this.orderID.textContent()) ?? "";
        console.log(orderId);
        await this.myOrdersBtn.click();
        await this.page1.waitFor();
        const rows = await this.page2;

        for (let i = 0; i < await rows.count(); ++i) {
            const rowOrderId =  (await rows.nth(i).locator("th").textContent()) ?? "";
            if (orderId.includes(rowOrderId)) {
                await rows.nth(i).locator("button").first().click();
                break;
            }}
        
        const orderIdDetails =   (await this.textCompare.textContent()) ?? "";
        await expect(orderId.includes(orderIdDetails)).toBeTruthy();
        
    }}
