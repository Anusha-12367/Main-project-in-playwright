import {test,expect} from '@playwright/test'
import { LoginDemoblaze } from '../Pages/LoginDemoblaze'
import { InventoryPage } from '../Pages/DemoblazeInventory'
import validLogindata from '../Utils/Testdataproject.json' with {type:'json'};

test('Add a product to cart',async({page})=>{
    const l=new LoginDemoblaze(page)
    const i=new InventoryPage(page)
    const user = validLogindata[3].username
    const pass = validLogindata[3].password
    await l.goto()
    await l.login(user,pass)
    await i.add()
    await expect(page).toHaveURL('https://www.demoblaze.com/prod.html?idp_=1#')

})