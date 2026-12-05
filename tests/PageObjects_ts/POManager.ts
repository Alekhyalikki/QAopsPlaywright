//const { loginPage, LoginPage } = require('./LoginPage');
import { LoginPage } from './LoginPage';
//const { dashboardPage, DashboardPage } = require('./DashboardPage');
import { DashboardPage } from './DashboardPage';
//const { checkoutPage, CheckoutPage } = require('./CheckoutPage');
import { CheckoutPage } from './CheckoutPage';
//nst { thankYouPage, ThankYouPage } = require('./ThankYouPage');
import { ThankYouPage } from './ThankYouPage';
import { Page } from "@playwright/test";


export class POManager {
    loginPage : LoginPage;
    dashboardPage : DashboardPage;
    checkoutPage : CheckoutPage;
    thankYouPage : ThankYouPage;
    page: Page;

    constructor(page:Page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.dashboardPage = new DashboardPage(page);
        this.checkoutPage = new CheckoutPage(page);
        this.thankYouPage = new ThankYouPage(page);
    }


    getLoginPage() {
        return this.loginPage;
    }

    getDashboardPage() {
        return this.dashboardPage;
    }

    getCheckoutPage() {
        return this.checkoutPage;
    }

    getThankYouPage() {
        return this.thankYouPage;
    }
}
//module.exports = { POManager };