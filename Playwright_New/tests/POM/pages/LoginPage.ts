import { Page, Locator } from '@playwright/test'
import { Interface } from 'node:readline'

export class LoginPage
{
    //Properties
    page: Page
    emailAddress: Locator
    password: Locator
    loginBtn: Locator
    userProfile: Locator
    errorMsg: Locator
    productPage: Locator
    constructor(page: Page)
    {
        this.page = page
        this.emailAddress = page.locator('[data-qa="login-email"]')
        this.password = page.locator('[data-qa="login-password"]')
        this.loginBtn = page.locator('[data-qa="login-button"]')
        this.userProfile = page.locator('//a[contains(text(), "Logged")]')
        this.errorMsg = page.getByText('incorrect')
        this.productPage = page.getByRole('link', { name: 'Products' })
    }
    //Methods
    async loginAs(username: string, password: string)
    {
        await this.emailAddress.fill(username)  
        await this.password.fill(password)
        await this.loginBtn.click()
    }
    async clickProductPage()
    {
        await this.productPage.click()
    }
}
//Page Interface
//goto()
//title()
//url()
//locator()
//getByText()
//getByRole()
//....

//Locator Interface
//click()
//fill()
//dblClick()
//clear()
//............