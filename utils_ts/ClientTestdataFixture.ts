//const base = require('@playwright/test');
import {test as baseTest } from '@playwright/test';

interface TestDataForOrder {
    userEmail: string;
    password: string;
    productName: string;
}
export const customTest = baseTest.extend<{forOrderPlacement: TestDataForOrder}>(
    {forOrderPlacement: async ({}, use) => {

        const data:TestDataForOrder = {
        userEmail: "alekhyajagillapuramm4@gmail.com",
            password: "Alekhya@12345",
                productName: "ZARA COAT 3"
    };
await use(data);
    }
});