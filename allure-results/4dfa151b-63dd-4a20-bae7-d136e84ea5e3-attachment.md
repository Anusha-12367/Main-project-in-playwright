# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InventoryDemoblaze.spec.js >> Add a product to cart
- Location: tests\InventoryDemoblaze.spec.js:6:5

# Error details

```
Error: expect(locator).toContainText(expected) failed

Locator: locator('.success td')
Expected substring: "Samsung galaxy s6"
Timeout: 5000ms
Error: element(s) not found

Call log:
  - Expect "toContainText" with timeout 5000ms
  - waiting for locator('.success td')

```

```yaml
- navigation:
  - link "PRODUCT STORE":
    - /url: index.html
    - img
    - text: PRODUCT STORE
  - list:
    - listitem:
      - link "Home (current)":
        - /url: index.html
    - listitem:
      - link "Contact":
        - /url: "#"
    - listitem:
      - link "About us":
        - /url: "#"
    - listitem:
      - link "Cart":
        - /url: cart.html
    - listitem
    - listitem:
      - link "Log out":
        - /url: "#"
    - listitem:
      - link "Welcome anusha nimish":
        - /url: "#"
    - listitem
- list:
  - listitem
  - listitem
  - listitem
- link:
  - /url: "#myCarousel-2"
- link:
  - /url: "#myCarousel-2"
- heading "Samsung galaxy s6" [level=2]
- separator
- heading "$360 *includes tax" [level=3]
- separator
- list:
  - listitem
- strong: Product description
- paragraph: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
- separator
- link "Add to cart":
  - /url: "#"
- heading "About Us" [level=4]
- paragraph: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
- heading "Get in Touch" [level=4]
- paragraph: "Address: 2390 El Camino Real"
- paragraph: "Phone: +440 123456"
- paragraph: "Email: demo@blazemeter.com"
- heading "PRODUCT STORE" [level=4]:
  - img
  - text: PRODUCT STORE
- contentinfo:
  - paragraph: Copyright © Product Store
```

# Test source

```ts
  1  | import {test,expect} from '@playwright/test'
  2  | import { LoginDemoblaze } from '../Pages/LoginDemoblaze'
  3  | import { InventoryPage } from '../Pages/DemoblazeInventory'
  4  | import validLogindata from '../Utils/Testdataproject.json' with {type:'json'};
  5  | 
  6  | test('Add a product to cart',async({page})=>{
  7  |     const l=new LoginDemoblaze(page)
  8  |     const i=new InventoryPage(page)
  9  |     const user = validLogindata[3].username
  10 |     const pass = validLogindata[3].password
  11 |     await l.goto()
  12 |     await l.login(user,pass)
  13 |     await i.add()
> 14 |     await expect(page.locator('.success td')).toContainText('Samsung galaxy s6')  
     |                                               ^ Error: expect(locator).toContainText(expected) failed
  15 | })
```