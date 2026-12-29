# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: asserastions.spec.ts >> tobehidden
- Location: tests\asserastions.spec.ts:3:1

# Error details

```
Error: expect(locator).toBeVisible() failed

Locator:  locator('[id="finish"]')
Expected: visible
Received: hidden
Timeout:  5000ms

Call log:
  - Expect "toBeVisible" locator('[id="finish"]') with timeout 5000ms
  - waiting for locator('[id="finish"]')
    13 × locator resolved to <div id="finish">…</div>
       - unexpected value "hidden"

```

```yaml
- link "Skip to content":
  - /url: "#content"
- 'link "The Internet: home"':
  - /url: /
  - text: The Internet powered by Sauce Labs
- region "Messages"
- main:
  - heading "Dynamically Loaded Page Elements" [level=3]
  - 'heading "Example 1: Element on page that is hidden" [level=4]'
  - button "Start"
- contentinfo:
  - text: Powered by
  - link "Elemental Selenium":
    - /url: https://elementalselenium.com/
  - text: and
  - link "Sauce Labs":
    - /url: https://saucelabs.com/
```

# Test source

```ts
  1  | import { expect, test } from "@playwright/test";
  2  | 
  3  | test("tobehidden", async ({ page }) => {
  4  |   await page.goto("https://the-internet.herokuapp.com/dynamic_loading/1");
  5  |   //   await expect(page.locator('[id="finish"]')).toBeHidden();
> 6  |   await expect(page.locator('[id="finish"]')).toBeVisible();
     |                                               ^ Error: expect(locator).toBeVisible() failed
  7  |   await page.close();
  8  | });
  9  | 
  10 | test("tohavetext", async ({ page }) => {
  11 |   await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
  12 |   await expect(page.locator("[id='input-example']")).toHaveText("Enable");
  13 |   await expect(page.locator("[id='input-example']")).not.toHaveText("Enabled");
  14 |   await page.close();
  15 | });
  16 | 
  17 | test("To Have Attribute", async ({ page }) => {
  18 |   await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
  19 |   await expect(page.locator("//*[@id='input-example']/button")).toHaveAttribute(
  20 |     //   await expect(page.locator("[id='input-example']")).toHaveAttribute(
  21 |     "autocomplete",
  22 |     "off",
  23 |   );
  24 |   await page.close();
  25 | });
  26 | 
  27 | test("To Have URL ", async ({ page }) => {
  28 |   await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
  29 |   await expect(page).toHaveURL(
  30 |     "https://the-internet.herokuapp.com/dynamic_controls",
  31 |   );
  32 |   await page.close();
  33 | });
  34 | 
  35 | test("To Have Title ", async ({ page }) => {
  36 |   await page.goto("https://the-internet.herokuapp.com/dynamic_controls");
  37 |   await expect(page).toHaveTitle("The Internet");
  38 |   await page.close();
  39 | });
```