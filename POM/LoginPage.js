// const {test, expect} =require('@playwright/test');
class LoginPage{
/**
   * @param {import('@playwright/test').Page} page
   */
    constructor (page){
        this.page = page;
        this.userName = page.locator('#user-name');
        this.password = page.getByPlaceholder('Password');
        this.loginButton = page.getByRole('button',{name:'Login'}); //type = submit so used button and value = Login
        this.errorMessage = page.locator("//h3[@data-test='error']");
    }

    async enterUserName(userName){
        await this.userName.fill(userName);
    }

    async enterPassword(password){
        await this.password.fill(password);
    }

    async loginClick(){
        await this.loginButton.click();
    }

    async loginWithCredentials(userName,password){
        await this.enterUserName(userName);
        await this.enterPassword(password);
        await this.loginClick();
    }

    async getErrorMessage(){
        return await this.errorMessage.textContent();
    }
}

module.exports = {LoginPage};