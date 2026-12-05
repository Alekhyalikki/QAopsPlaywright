const { loginPage, LoginPage } = require('./LoginPage');
const { dashboardPage, DashboardPage } = require('./DashboardPage');
const { checkoutPage, CheckoutPage } = require('./CheckoutPage');
const { thankYouPage, ThankYouPage } = require('./ThankYouPage');

class POManager {
    constructor(page) {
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
module.exports = { POManager };