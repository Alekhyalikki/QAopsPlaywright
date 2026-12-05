import {test} from '@playwright/test';
import {POManager} from './PageObjects_ts/POManager';
import {customTest} from '../utils_ts/ClientTestdataFixture';
//JSON-->String-->Object
const dataset=JSON.parse(JSON.stringify(require('../utils_ts/ClientTestTestData.json')));

/*for(const data of dataset)
{
test(`@Web Browser playwright test ${data.productName}`, async ({ browser},testInfo ) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    console.log('Retry number:', testInfo.retry);

    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(data.userEmail,data.password);

    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(data.productName);
    await dashboardPage.navigateToCart();

    const checkoutPage = poManager.getCheckoutPage();
    await checkoutPage.checkoutProduct(data.userEmail,data.productName);
    await checkoutPage.submitProduct();

    const thankYouPage = poManager.getThankYouPage();
    await thankYouPage.checkOrderDetails();
});
}*/



customTest(`Client app test`, async ({ browser,forOrderPlacement},testInfo) => {
    const context = await browser.newContext();
    const page = await context.newPage();
    console.log('Retry number:', testInfo.retry);


    const poManager = new POManager(page);
    const loginPage = poManager.getLoginPage();
    await loginPage.goTo();
    await loginPage.validLogin(forOrderPlacement.userEmail,forOrderPlacement.password);

    const dashboardPage = poManager.getDashboardPage();
    await dashboardPage.searchProductAddCart(forOrderPlacement.productName);
    await dashboardPage.navigateToCart();

    const checkoutPage = poManager.getCheckoutPage();
    await checkoutPage.checkoutProduct(forOrderPlacement.userEmail,forOrderPlacement.productName);
    await checkoutPage.submitProduct();

    const thankYouPage = poManager.getThankYouPage();
    await thankYouPage.checkOrderDetails();
});