import { Page, Locator } from '@playwright/test'

export class HomePage
{
    //Properities
    page: Page                   //Class Level Variables or Instance Variable  //Declartion only 
    signupLoginBtn: Locator
    constructor(page: Page)      //Local Variable
    {
        this.page = page;
        this.signupLoginBtn = page.locator('[href="/login"]')
    }

    //Methods
    async gotoHomePage()
    {
        await this.page.goto("https://automationexercise.com/")
    }
    async clickSignupLoginBtn()
    {
        await this.signupLoginBtn.click()
    }    
}










