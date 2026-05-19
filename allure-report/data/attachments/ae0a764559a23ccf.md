# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: SignupTest.spec.js >> Signup in home screen
- Location: tests\SignupTest.spec.js:5:5

# Error details

```
Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.demoblaze.com/
Call log:
  - navigating to "https://www.demoblaze.com/", waiting until "load"

```

# Page snapshot

```yaml
- generic [ref=e3]:
  - generic [ref=e5]:
    - heading "Press space to play" [level=1] [ref=e6]
    - generic [ref=e7]:
      - paragraph [ref=e8]: "Try:"
      - list [ref=e9]:
        - listitem [ref=e10]: Checking the network cables, modem, and router
        - listitem [ref=e11]: Reconnecting to Wi-Fi
        - listitem [ref=e12]:
          - link "Running Windows Network Diagnostics" [ref=e13] [cursor=pointer]:
            - /url: javascript:diagnoseErrors()
    - generic [ref=e14]: ERR_INTERNET_DISCONNECTED
  - application "Dino game, press space to play" [ref=e16]
```

# Test source

```ts
  1  | import { LoginDemoblaze } from "./LoginDemoblaze"
  2  | export class SignupPage{     
  3  |    constructor(page){
  4  |     this.page=page
  5  |     this.signbut=page.locator('#signin2')
  6  |     this.userName=page.locator('#sign-username')
  7  |     this.password=page.locator('#sign-password')
  8  |     this.loginb=page.locator('button[onclick="register()"]')
  9  |     this.closeb=page.locator('#signInModal .btn-secondary')
  10 |    }
  11 | async goto(){   
> 12 |     await this.page.goto('https://www.demoblaze.com/')
     |                     ^ Error: page.goto: net::ERR_INTERNET_DISCONNECTED at https://www.demoblaze.com/
  13 |     return this
  14 | }
  15 | async signup(user,pass){
  16 |     
  17 |     await this.signbut.click()
  18 |     await this.userName.waitFor({state:'visible'})
  19 |     await this.userName.fill(user)
  20 |     await this.password.fill(pass)
  21 |     await this.loginb.click() 
  22 |     return new LoginDemoblaze(this.page)
  23 | }
  24 | async enterSignupDetails(user,pass){
  25 | 
  26 |         await this.signbut.click()
  27 | 
  28 |         await this.userName.fill(user)
  29 | 
  30 |         await this.password.fill(pass)
  31 |     }
  32 | async closeButton(){
  33 |     await this.closeb.click()
  34 | }
  35 | }
```