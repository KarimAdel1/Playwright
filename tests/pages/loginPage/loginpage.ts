import Basepage from "../basePage";

export default class LoginPage extends Basepage {
  private readonly username = this.page.locator('[id="user-name"]');
  private readonly password = this.page.locator('[id="password"]');
  private readonly LoginButton = this.page.locator('[id="login-button"]');

  async enterUsername(username: string) {
    await this.EnterTextToElement(this.username, username);
  }

  async enterPassword(password : string) {
    await this.EnterTextToElement(this.password, password);
  }

  async clickonLoginButton() {
    await this.ClicklOnElement(this.LoginButton);
  }
}
