import { Page } from "@playwright/test";
import { expect, test } from "../fixtures/fixtures";
import * as testDate from "./testDate/testDate.json";
import productPage from "./pages/productPage/productPage";
import LoginPage from "./pages/loginPage/loginpage";

let page: Page;
let loginPage: LoginPage;
let productpage: productPage;
test.describe("suite 1", () => {
  test.beforeEach(async ({ browser }) => {
    page = await browser.newPage();

    loginPage = new LoginPage(page);
    productpage = new productPage(page);
    await page.goto("https://www.saucedemo.com/");
  });

  test.afterEach(async () => {
    page.close();
  });

  test("E2E", async ({}) => {
    await page.goto("https://www.saucedemo.com/");
    await loginPage.enterUsername(testDate.username);
    await loginPage.enterPassword(testDate.password);
    await loginPage.takescreenshot("./tests/screenshots/loginPage.png");
    await loginPage.clickonLoginButton();
    await productpage.clickonAddtoCartButton();
    await productpage.takescreenshot("./tests/screenshots/productPage.png");
    await productpage.clickonCartButton();
    await productpage.takescreenshot("./tests/screenshots/cartPage.png");
  });
});

test("outsidesuite  @sanity", async () => {
  console.log("am outside suite sanity");
});

test("outsidesuite  @somke", async () => {
  console.log("am outside suite somke");
});

test("outsidesuite  @regression", async () => {
  console.log("am outside suite regression");
});

test("outsidesuite  @Confirmation", async () => {
  console.log("am outside suite regression");
});
test("outsidesuite  @Retest", async () => {
  console.log("am outside suite regression");
});
test("outsidesuite  @Approved", async () => {
  console.log("am outside suite regression");
});
