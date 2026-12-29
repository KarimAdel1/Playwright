# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: pom.spec.ts >> suite 1 >> E2E
- Location: tests\pom.spec.ts:23:3

# Error details

```
Error: browserType.launch: Executable doesn't exist at C:\Users\User\AppData\Local\ms-playwright\chromium_headless_shell-1260\chrome-headless-shell-win64\chrome-headless-shell.exe
╔════════════════════════════════════════════════════════════╗
║ Looks like Playwright was just installed or updated.       ║
║ Please run the following command to download new browsers: ║
║                                                            ║
║     npx playwright install                                 ║
║                                                            ║
║ <3 Playwright Team                                         ║
╚════════════════════════════════════════════════════════════╝
```

```
TypeError: Cannot read properties of undefined (reading 'close')
```

# Test source

```ts
  1  | import { Page } from "@playwright/test";
  2  | import { expect, test } from "../fixtures/fixtures";
  3  | import * as testDate from "./testDate/testDate.json";
  4  | import productPage from "./pages/productPage/ProductPage";
  5  | import LoginPage from "./pages/loginPage/loginpage";
  6  | 
  7  | let page: Page;
  8  | let loginPage: LoginPage;
  9  | let productpage: productPage;
  10 | test.describe("suite 1", () => {
  11 |   test.beforeEach(async ({ browser }) => {
  12 |     page = await browser.newPage();
  13 | 
  14 |     loginPage = new LoginPage(page);
  15 |     productpage = new productPage(page);
  16 |     await page.goto("https://www.saucedemo.com/");
  17 |   });
  18 | 
  19 |   test.afterEach(async () => {
> 20 |     page.close();
     |          ^ TypeError: Cannot read properties of undefined (reading 'close')
  21 |   });
  22 | 
  23 |   test("E2E", async ({}) => {
  24 |     await page.goto("https://www.saucedemo.com/");
  25 |     await loginPage.enterUsername(testDate.username);
  26 |     await loginPage.enterPassword(testDate.password);
  27 |     await loginPage.takescreenshot("./tests/screenshots/loginPage.png");
  28 |     await loginPage.clickonLoginButton();
  29 |     await productpage.clickonAddtoCartButton();
  30 |     await productpage.takescreenshot("./tests/screenshots/productPage.png");
  31 |     await productpage.clickonCartButton();
  32 |     await productpage.takescreenshot("./tests/screenshots/cartPage.png");
  33 |   });
  34 | });
  35 | 
  36 | test("outsidesuite  @sanity", async () => {
  37 |   console.log("am outside suite sanity");
  38 | });
  39 | 
  40 | test("outsidesuite  @somke", async () => {
  41 |   console.log("am outside suite somke");
  42 | });
  43 | 
  44 | test("outsidesuite  @regression", async () => {
  45 |   console.log("am outside suite regression");
  46 | });
  47 | 
  48 | 
```