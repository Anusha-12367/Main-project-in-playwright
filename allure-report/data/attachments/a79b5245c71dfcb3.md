# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InventoryDemoblaze.spec.js >> Add a product to cart
- Location: tests\InventoryDemoblaze.spec.js:5:5

# Error details

```
ReferenceError: expect is not defined
```

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.success td')
Expected substring: "Samsung galaxy s6"
Received string:    ""

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('.success td')

```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | import { LoginDemoblaze } from '../Pages/LoginDemoblaze'
  3  | import { InventoryPage } from '../Pages/DemoblazeInventory'
  4  | import validLogindata from '../Utils/Testdataproject.json' with {type:'json'};
  5  | test('Add a product to cart',async({page})=>{
  6  |     const l=new LoginDemoblaze(page)
  7  |     const i=new InventoryPage(page)
  8  |     const user = validLogindata[3].username
  9  |     const pass = validLogindata[3].password
  10 |     await l.goto()
  11 |     await l.login(user,pass)
  12 |     await i.add()
> 13 |     await expect(page.locator('.success td')).toContainText('Samsung galaxy s6')  
     |                                               ^ Error: expect(locator).toContainText(expected) failed
  14 | })
```