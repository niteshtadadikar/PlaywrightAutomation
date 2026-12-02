const {test,expect} = require('@playwright/test');
const { POMManager } = require('../POM/POMManager.js');

test('Dynamic Login Form Authentication Validation', async({page})=>{
    await page.goto('/');
    const pomManager = new POMManager(page);
    const loginPage = pomManager.loginPage;

    await loginPage.loginWithCredentials('standard_user','secret_sauce');
    expect(await page.url().includes('inventory1.html')).toBeTruthy;  
})

test('System Boundary Error Processing (Invalid Login)', async ({page}) =>{

    await page.goto('/');
    const pomManager = new POMManager(page);
    const loginPage = pomManager.loginPage;

    await loginPage.loginWithCredentials('standard_user','secret_sauce1');
    expect(await loginPage.getErrorMessage()).toContain('Epic sadface: Username and password do not match any user in this service');
})

test('Stateful Account Locking Integrity Checks', async ({page}) => {

    await page.goto('/');

    const pomManager = new POMManager(page);
    const loginPage = pomManager.loginPage;

    await loginPage.loginWithCredentials('locked_out_user','secret_sauce');
    expect(await loginPage.getErrorMessage()).toContain('Epic sadface: Sorry, this user has been locked out.');
})