import Basepage from "../basePage";

export default class productPage extends Basepage {
  private readonly saucelapsbackpackaddtocartbutton = this.page.locator(
    '[id="add-to-cart-sauce-labs-backpack"]',
  );
  private readonly cartbutton = this.page.locator(
    '[id="shopping_cart_container"]',
  );

  async clickonAddtoCartButton() {
    await this.ClicklOnElement(this.saucelapsbackpackaddtocartbutton);
  }
  async clickonCartButton() {
    await this.ClicklOnElement(this.cartbutton);
  }
}
