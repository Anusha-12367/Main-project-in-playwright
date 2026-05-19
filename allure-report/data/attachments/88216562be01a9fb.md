# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: InventoryDemoblaze.spec.js >> Add a product to cart
- Location: tests\InventoryDemoblaze.spec.js:6:5

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator: getByText('Samsung galaxy s6')
Expected: visible
Error: strict mode violation: getByText('Samsung galaxy s6') resolved to 2 elements:
    1) <h2 class="name">Samsung galaxy s6</h2> aka getByRole('heading', { name: 'Samsung galaxy s6' })
    2) <p>The Samsung Galaxy S6 is powered by 1.5GHz octa-c…</p> aka getByText('The Samsung Galaxy S6 is')

Call log:
  - Expect "toBeVisible" with timeout 5000ms
  - waiting for getByText('Samsung galaxy s6')

```

# Page snapshot

```yaml
- generic [ref=e1]:
  - text:             
  - navigation [ref=e2]:
    - generic [ref=e3]:
      - link "PRODUCT STORE" [ref=e4] [cursor=pointer]:
        - /url: index.html
        - img [ref=e5]
        - text: PRODUCT STORE
      - list [ref=e7]:
        - listitem [ref=e8]:
          - link "Home (current)" [ref=e9] [cursor=pointer]:
            - /url: index.html
            - text: Home
            - generic [ref=e10]: (current)
        - listitem [ref=e11]:
          - link "Contact" [ref=e12] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e13]:
          - link "About us" [ref=e14] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e15]:
          - link "Cart" [ref=e16] [cursor=pointer]:
            - /url: cart.html
        - listitem
        - listitem [ref=e17]:
          - link "Log out" [ref=e18] [cursor=pointer]:
            - /url: "#"
        - listitem [ref=e19]:
          - link "Welcome anusha nimish" [ref=e20] [cursor=pointer]:
            - /url: "#"
        - listitem
  - generic [ref=e22]:
    - generic [ref=e25]:
      - list [ref=e26]:
        - listitem [ref=e27] [cursor=pointer]
        - listitem [ref=e28] [cursor=pointer]
        - listitem [ref=e29] [cursor=pointer]
      - link:
        - /url: "#myCarousel-2"
      - link:
        - /url: "#myCarousel-2"
    - generic [ref=e32]:
      - heading "Samsung galaxy s6" [level=2] [ref=e33]
      - separator [ref=e34]
      - heading "$360 *includes tax" [level=3] [ref=e35]
      - separator [ref=e36]
      - generic [ref=e37]:
        - list:
          - listitem
        - generic [ref=e39]:
          - strong [ref=e40]: Product description
          - paragraph [ref=e41]: The Samsung Galaxy S6 is powered by 1.5GHz octa-core Samsung Exynos 7420 processor and it comes with 3GB of RAM. The phone packs 32GB of internal storage cannot be expanded.
      - separator [ref=e42]
      - link "Add to cart" [active] [ref=e45] [cursor=pointer]:
        - /url: "#"
  - generic [ref=e47]:
    - generic [ref=e50]:
      - heading "About Us" [level=4] [ref=e51]
      - paragraph [ref=e52]: We believe performance needs to be validated at every stage of the software development cycle and our open source compatible, massively scalable platform makes that a reality.
    - generic [ref=e55]:
      - heading "Get in Touch" [level=4] [ref=e56]
      - paragraph [ref=e57]: "Address: 2390 El Camino Real"
      - paragraph [ref=e58]: "Phone: +440 123456"
      - paragraph [ref=e59]: "Email: demo@blazemeter.com"
    - heading "PRODUCT STORE" [level=4] [ref=e63]:
      - img [ref=e64]
      - text: PRODUCT STORE
  - contentinfo [ref=e65]:
    - paragraph [ref=e66]: Copyright © Product Store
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
  14 |     await expect(page).toHaveURL('https://www.demoblaze.com/prod.html?idp_=1#')
> 15 |     await expect(page.getByText('Samsung galaxy s6')).toBeVisible()
     |                                                       ^ Error: expect(locator).toBeVisible() failed
  16 | 
  17 | })
```