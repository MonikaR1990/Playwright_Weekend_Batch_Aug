import { Page, Locator } from "@playwright/test";

export class CartPage
{
    //Properties
    page: Page
    shoppingCartHeader: Locator
    cartProducts: Locator
    productName: Locator  
    productPrice: Locator
    productQuantity: Locator
    productTotalPrice: Locator
    constructor(page: Page)
    {
        this.page = page
        this.shoppingCartHeader = page.getByText('Shopping Cart')
        this.cartProducts = page.locator('.cart_product')
        this.productName = page.locator('.cart_description h4 a')
        this.productPrice = page.locator('.cart_price p')
        this.productQuantity = page.locator('.cart_quantity button')
        this.productTotalPrice = page.locator('.cart_total_price')
    }
    //Methods
    async isCartPageLoaded()
    {
        await this.page.waitForLoadState('load')
        return await this.shoppingCartHeader.isVisible()
    }
    async getCartProductsCount()
    {
        return await this.cartProducts.count() //3
    }
    async getProductName(index: number)
    {
        return await this.productName.nth(index).textContent()  //Men Tshirt
    }
    async getProductPrice(index: number)
    {
        return await this.productPrice.nth(index).textContent()  //Rs. 500
    }
    async getProductQuantity(index: number)
    {
        const quantity = await this.productQuantity.nth(index).textContent()  //6
        return Number(quantity)
    }
}