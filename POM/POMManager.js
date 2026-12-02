const {LoginPage} = require('./LoginPage.js');
const {CartPage} = require('./CartPage.js');
const {CheckoutPage} = require('./CheckoutPage.js');
const {InventoryPage} = require('./InventoryPage.js');

class POMManager{

    constructor(page){
        this.loginPage = new LoginPage(page);
        this.cartPage = new CartPage(page);
        this.checkoutPage = new CheckoutPage(page);
        this.inventoryPage = new InventoryPage(page);
    }
}

module.exports = {POMManager};