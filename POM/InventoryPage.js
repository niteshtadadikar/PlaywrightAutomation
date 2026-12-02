const { text } = require('node:stream/consumers');

class InventoryPage{
/**
 * @param {import ('@playwright/test').Page} page 
 */
    constructor (page){
        this.page = page;
        this.inventoryNames = page.locator("xpath=.//div[@data-test='inventory-item-name']");
        this.inventoryCards = page.locator("//div[@data-test='inventory-item']");
        this.inventoryPrices = page.locator("xpath=.//div[@data-test='inventory-item-price']");
        this.addToCart = page.getByRole('button',{name: 'Add to cart'});
        this.cartProductNumber = page.locator("//span[@data-test='shopping-cart-badge']");
        this.remove = page.getByRole('button',{name: 'Remove'});
        this.sortDropdown = page.locator('.product_sort_container');
    }

    async productCounts(){
        return await this.inventoryCards.count(); 
    }

    async addSelectedProduct(productName){
       const targetCard = await this.inventoryCards.filter({
        has: this.inventoryNames.getByText(productName,{exact:true})
       }); 
      await targetCard.locator(this.addToCart).click(); 
    }

    async removeSelectedProduct(productName){
        const targetCard = await this.inventoryCards.filter({
            has: this.inventoryNames.getByText(productName, {exact:true})
        })

        await targetCard.locator(this.remove).click();
    }

    async cartProductCount(){
       return await this.cartProductNumber.textContent();
    }

    async selectDropDown(options){
        await this.sortDropdown.selectOption(options);
    }
    async productNamesList(){
        await this.inventoryCards.last().locator(this.inventoryNames).last().waitFor();
        const productName = await this.inventoryCards.locator(this.inventoryNames).allTextContents();
        return productName;
    }

    async sortProductByDescendingAlphabets(){
        await this.selectDropDown('za');
        await this.inventoryCards.locator(this.inventoryNames).last().waitFor();
        return await this.inventoryCards.locator(this.inventoryNames).allTextContents();
    }

    async productPriceList(){
        await this.inventoryCards.locator(this.inventoryPrices).last().waitFor();
        const rawPrices= await this.inventoryCards.locator(this.inventoryPrices).allTextContents();
        const productPrices= rawPrices.map(productPrice => parseFloat(productPrice.replace('$','')));
        return productPrices;
    }
    async sortProductByPriceByHighToLow(){
        await this.selectDropDown('hilo');
        await this.inventoryCards.locator(this.inventoryPrices).last().waitFor();
        const raoSortedProductPrices =  await this.inventoryCards.locator(this.inventoryPrices).allTextContents();
        const sortedProductPrices=raoSortedProductPrices.map(Prices=> parseFloat(Prices.replace('$','')));
        return sortedProductPrices;
    }
}
module.exports = {InventoryPage};