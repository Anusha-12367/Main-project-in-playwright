import {test,expect} from '@playwright/test'
import {LoginDemoblaze} from '../Pages/LoginDemoblaze' 
import {LogoutPage} from '../Pages/LogoutDemoblaze'
import validLogindata from '../Utils/Testdataproject.json' with {type:'json'};  

test('Logout with valid credentials',async({page})=>{
     const loginpage=new LoginDemoblaze(page)    
     const logoutpage=new LogoutPage(page)    
         const user = validLogindata[3].username
         const pass = validLogindata[3].password
        await loginpage.goto()
        await loginpage.login(user,pass) 
        await logoutpage.logout()
         // Assertion after logout
    await expect(page.locator('#login2'))
        .toBeVisible()

    // Assertion that user label disappears
    await expect(page.locator('#nameofuser'))
        .not.toBeVisible()

})