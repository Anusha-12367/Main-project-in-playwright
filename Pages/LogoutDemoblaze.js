
export class LogoutPage{     
   constructor(page){
    this.page=page
    this.logoutbut=page.locator('#logout2')
   }
async logout(){   
    await this.logoutbut.click()
}
}