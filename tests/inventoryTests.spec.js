const {test,expect} = require('@playwright/test');
const {POMManager} = require('../POM/POMManager');

test('Verify Total Product Count on Inventory Page', async ({page})=>{

    const pomManager = new POMManager(page);
    const loginPage = pomManager.loginPage;
    const inventoryPage = pomManager.inventoryPage;
    await page.goto('/');

    await loginPage.loginWithCredentials('standard_user','secret_sauce');
    expect(await inventoryPage.productCounts()).toEqual(6);
})

test('Verify Cart Badge Updates When Adding an Item', async ({page})=>{

    const pomManager = new POMManager(page);
    const loginPage = pomManager.loginPage;
    const inventoryPage = pomManager.inventoryPage;

    await page.goto('/');
    await loginPage.loginWithCredentials('standard_user','secret_sauce');
    await inventoryPage.addSelectedProduct('Sauce Labs Onesie');
    expect(await inventoryPage.cartProductCount()).toEqual("1");
})

test('Verify Cart Badge Updates When Removing an Item', async ({page})=>{

    const pomManager = new POMManager(page);
    const loginPage = pomManager.loginPage;
    const inventoryPage = pomManager.inventoryPage;
    await page.goto('/');
    await loginPage.loginWithCredentials('standard_user','secret_sauce');
    await inventoryPage.addSelectedProduct('Sauce Labs Onesie');
    await inventoryPage.addSelectedProduct('Sauce Labs Backpack');
    expect(await inventoryPage.cartProductCount()).toEqual("2");

    await inventoryPage.removeSelectedProduct('Sauce Labs Onesie');
    expect(await inventoryPage.cartProductCount()).toEqual("1");

})

test('Verify Alphabetical Sorting (Name: Z to A)', async ({page})=>{

    const pomManager = new POMManager(page);
    const loginPage = pomManager.loginPage;
    const inventoryPage = pomManager.inventoryPage;

    await page.goto('/');
    await loginPage.loginWithCredentials('standard_user','secret_sauce');
    const sortedProductList = (await inventoryPage.productNamesList()).sort();
    const reversedProductList = sortedProductList.reverse();
    expect(await inventoryPage.sortProductByDescendingAlphabets()).toEqual(reversedProductList);
})

test('Verify Price Sorting (High to Low)', async ({page})=>{

    const pomManager = new POMManager(page);
    const loginPage = pomManager.loginPage;
    const inventoryPage = pomManager.inventoryPage;

    await page.goto('/');
    await loginPage.loginWithCredentials('standard_user','secret_sauce');
    const sortedProductPriceList = (await inventoryPage.productPriceList());
    const reverseProductPriceList = [...sortedProductPriceList].sort((a,b)=>b-a);

    expect(await inventoryPage.sortProductByPriceByHighToLow()).toEqual(reverseProductPriceList);

})