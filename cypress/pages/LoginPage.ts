export class LoginPage {
  username = 'input[name="username"]';
  password = 'input[name="password"]';
  loginBtn = 'button[type="submit"]';

  login(user: string, pass: string) {
    // Wait for username field to be visible (up to 10s)
    cy.get(this.username, { timeout: 15000 }).should("be.visible").type(user);
    cy.get(this.password).type(pass);
    cy.get(this.loginBtn).click();
  }
}
