export class AddMonitorToCart{
    constructor(page){
        this.page=page
        this.monitorCategory = page.locator('a[onclick="byCat(\'monitor\')"]')
        this.monitor=page.locator('a[href="prod.html?idp_=10"]').nth(1)
        this.addtocart = page.locator('a[onclick="addToCart(10)"]')
        this.viewcart = page.locator('a[href="cart.html"]').nth(1)
        this.confirmation = page.locator('.sweet-alert').locator('h2')
    }
    async addMonitor(){
      
         // Open product page
        await this.monitorCategory.click()
        await this.monitor.click()

        //handles dialog first time
        this.page.once('dialog', async dialog => {

            console.log(dialog.message())

            await dialog.accept()
        })

        await this.addtocart.click()
        await this.page.waitForTimeout(2000)

    }

}