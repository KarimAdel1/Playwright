import { expect, test } from "@playwright/test";

test("tobehidden", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1");
  //   await expect(page.locator('[id="finish"]')).toBeHidden();
  await expect(page.locator('[id="finish"]')).toBeVisible();
  await page.close();
});

test("tohavetext", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
  await expect(page.locator("[id='input-example']")).toHaveText("Enable");
  await expect(page.locator("[id='input-example']")).not.toHaveText("Enabled");
  await page.close();
});

test("To Have Attribute", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
  await expect(page.locator("//*[@id='input-example']/button")).toHaveAttribute(
    //   await expect(page.locator("[id='input-example']")).toHaveAttribute(
    "autocomplete",
    "off",
  );
  await page.close();
});

test("To Have URL ", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
  await expect(page).toHaveURL(
    "https://the-internet.herokuapp.com/dynamic_controls",
  );
  await page.close();
});

test("To Have Title ", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
  await expect(page).toHaveTitle("The Internet");
  await page.close();
});