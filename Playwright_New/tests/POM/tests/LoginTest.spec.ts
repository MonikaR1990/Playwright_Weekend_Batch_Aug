import { test, expect } from '@playwright/test'
import { HomePage } from '../pages/HomePage'
import { LoginPage } from '../pages/LoginPage'

let home: HomePage
let login: LoginPage

test.describe('Login Test', ()=>{
    test.beforeEach(async({page})=>{
        home = new HomePage(page)
        login = new LoginPage(page)

        await home.gotoHomePage()
        await home.clickSignupLoginBtn()
        
       
    })

    test('Valid Login', async({page})=>{
        await login.loginAs("newtesting@gmail.com", "newtesting@123")
        
        await expect(login.userProfile).toBeVisible()
        await expect(page).toHaveURL('https://automationexercise.com/')
    }) 
    
    test("Invalid Login", async({page})=>{
        await login.loginAs("wrong@gmail.com", "wrongpassword")

        await expect(login.errorMsg).toBeVisible()
        await expect(page).toHaveURL('https://automationexercise.com/login')
    })
    test.afterEach(async({page})=>{
        await page.close()
    })
})

