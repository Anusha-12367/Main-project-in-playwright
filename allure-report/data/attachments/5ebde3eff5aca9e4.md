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

# Test source

```ts
  1  | export class InventoryPage{
  2  |     constructor(page){
  3  |         this.page=page
  4  |         this.cart = page.locator('a[href="prod.html?idp_=1"]').nth(1)
  5  |         this.addtocart = page.getByRole('link', { name: 'Add to cart' })
  6  |     }
  7  |     async add(){
  8  |         await this.cart.click()
  9  |         this.page.once('dialog', async dialog => {
> 10 |             expect(dialog.message()).toContain('Product added')
     |             ^ ReferenceError: expect is not defined
  11 |             await dialog.accept()
  12 |         })
  13 |         await this.addtocart.click()
  14 |     }
  15 | }
```