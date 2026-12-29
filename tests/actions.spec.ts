import { expect, test } from "@playwright/test";

test("textbox", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/login");
  await page.locator('[id="username"]').fill("tomsmith");
  await page.locator('[id="password"]').fill("SuperSecretPassword!");
  await page.locator('[id="password"]').press("Enter");
  await page.close();
});

test("MouseClick", async ({ page }) => {
  await page.goto("https://play1.automationcamp.ir/mouse_events.html");
  await page.locator('[id="click_area"]').click();
  await expect(page.locator('[id="click_type"]')).toHaveText("Click");
  await page.locator('[id="click_area"]').dblclick();
  await expect(page.locator('[id="click_type"]')).toHaveText("Double-Click");
  await page.locator('[id="click_area"]').click({ button: "right" });
  await expect(page.locator('[id="click_type"]')).toHaveText("Right-Click");

  await page.close();
});

test("Radio", async ({ page }) => {
  await page.goto("http://test.rubywatir.com/radios.php");
  await page.locator('[class="radioclass"]').check();
  await expect(page.locator('["id=radioId"]')).not.toBeChecked;
  await page.locator('[id="radioId"]').check();
  await expect(page.locator('["id=radioId"]')).toBeChecked;
  await page.close();
});

test("DropDownList", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/dropdown");
  await page.selectOption('[id="dropdown"]', {
    value: "1",
  });
  await page.selectOption('[id="dropdown"]', {
    label: "Option 2",
  });
  await page.selectOption('[id="dropdown"]', {
    index: 2,
  });

  await page.locator('[id="dropdown"]').selectOption("Option 1");
});

//  ----------------------

test("Multitaps", async ({ page }) => {
  await page.goto("https://the-internet.herokuapp.com/windows");
  const [browserTabs] = await Promise.all([
    page.waitForEvent("popup"),
    await page.locator('[href="/windows/new"]').click(),
  ]);

  await browserTabs.waitForLoadState();
  const pages = browserTabs.context().pages();
  const defaultTap = pages[0];

  await expect(defaultTap.locator("//h3")).toContainText(
    "Opening a new window",
  );

  const lastpage = pages[pages.length - 1];
  await expect(lastpage.locator("//h3")).toHaveText("New Window");

  defaultTap.close;
  lastpage.close;
});
