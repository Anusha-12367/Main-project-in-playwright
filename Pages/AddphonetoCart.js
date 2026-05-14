export class AddPhoneToCart{
    constructor(page){
        this.page=page
        this.nokia = page.getByRole('link', { name: 'Nexus 6' })
        this.addtocart = page.getByRole('link', { name: 'Add to cart' })
        this.viewcart = page.getByRole('link', { name: 'Cart', exact: true })
        this.confirmation = page.locator('.sweet-alert').locator('h2')
    }
    async addPhone(){
      
         // Open product page
        await this.nokia.click()

        //handles dialog first time
        this.page.once('dialog', async dialog => {

            console.log(dialog.message())

            await dialog.accept()
        })

        await this.addtocart.click()
        await this.page.waitForTimeout(2000)

    }

    async ViewCart(){
        await this.viewcart.click()
        await this.page.waitForTimeout(2000)
    }

    async PlaceOrder(){
          await this.page.getByRole('button', { name: 'Place Order' }).click()
          await this.page.locator('#orderModal').waitFor({ state: 'visible' })
    }
    async fillDetails(name, country, city, card, month, year){
        await this.page.locator('#name').fill(name)
        await this.page.locator('#country').fill(country)
        await this.page.locator('#city').fill(city)
        await this.page.locator('#card').fill(card)
        await this.page.locator('#month').fill(month)
        await this.page.locator('#year').fill(year)
        await this.page.getByRole('button', { name: 'Purchase' }).click()
        await this.confirmation.waitFor({state:'visible'})
        return this.confirmation.textContent()
        
    }
}