import { test as baseTest } from "@playwright/test";
import LoginPage from "../tests/pages/loginPage/loginpage";
import productPage from "../tests/pages/productPage/ProductPage";

type pages = {
  loginpage: LoginPage;
  productpage: productPage;
};

const testpages = baseTest.extend<pages>({
  loginpage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },

  productpage: async ({ page }, use) => {
    await use(new productPage(page));
  },
});

export const test = testpages;
export const expect = testpages.expect;
