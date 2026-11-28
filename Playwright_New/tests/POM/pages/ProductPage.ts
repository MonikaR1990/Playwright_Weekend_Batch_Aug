import { Page, Locator } from '@playwright/test'

export class ProductPage
{
    //Properties
    page: Page   //Instance Variable
    productHeader: Locator
    productWrapper: Locator
    addtoCartBtn: Locator
    continueShoppingBtn: Locator
    cartLink: Locator
    constructor(page: Page) //Local Variable
    {
        this.page = page
        this.productHeader = page.getByText('All Products')
        this.productWrapper = page.locator('.product-image-wrapper')
        this.addtoCartBtn = page.locator('.overlay-content a')
        this.continueShoppingBtn = page.getByText('Continue Shopping')
        this.cartLink = page.getByText('View Cart')
    }
    //Methods
    async isProductPageloaded()
    {
        await this.page.waitForLoadState('load')
        return await this.productHeader.isVisible()
    }
    async addProductToCart(index: number)
    {
        await this.productWrapper.nth(index).hover()
        await this.addtoCartBtn.nth(index).click()
    }
    async clickContinueShoppingBtn()
    {
        await this.continueShoppingBtn.click()
    }
    async clickCartLink()
    {
        await this.cartLink.click()
    }
}         

