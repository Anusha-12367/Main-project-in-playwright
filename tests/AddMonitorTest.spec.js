import {test,expect} from '@playwright/test'
import { LoginDemoblaze } from '../Pages/LoginDemoblaze'
import { AddPhoneToCart } from '../Pages/AddphonetoCart'
import { AddMonitorToCart } from '../Pages/AddMonitor'
import validLogindata from '../Utils/Testdataproject.json' assert { type: 'json' };
test('Add a product to cart',async({page})=>{
    const l=new LoginDemoblaze(page)
    const a=new AddPhoneToCart(page)
    const m=new AddMonitorToCart(page)
    const user = validLogindata[3].username
    const pass = validLogindata[3].password
    await l.goto()
    await l.login(user,pass)
    await m.addMonitor()
    await a.ViewCart()
    await a.PlaceOrder()
    await a.fillDetails('Anusha nimish', 'India', 'Thodupuzha', '1234567890123456', '12', '2025')
    const confirmationMessage = await a.confirmation.textContent()
    console.log(confirmationMessage)
    expect(confirmationMessage).toContain('Thank you for your purchase!')
})