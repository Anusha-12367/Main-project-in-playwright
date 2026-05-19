import { expect } from '@playwright/test';
export class InventoryPage{
    constructor(page){
        this.page=page
        this.cart = page.locator('a[href="prod.html?idp_=1"]').nth(1)
        this.addtocart = page.getByRole('link', { name: 'Add to cart' })
    }
    async add(){
        await this.cart.click()
            //handles dialog first time
             this.page.once('dialog', async dialog => {
            expect(dialog.message()).toContain('Product added')
            await dialog.accept()
        })
        await this.addtocart.click()
    }
}