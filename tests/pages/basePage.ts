import { Locator, Page } from "@playwright/test";

export default class Basepage {
  protected readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  protected async ClicklOnElement(element: Locator) {
    await element.click();
  }

  protected async EnterTextToElement(element: Locator, text: string) {
    await element.fill(text);
  }

  public async takescreenshot(filepath: string) {
    await this.page.screenshot({ path: filepath });
    
  }
}
