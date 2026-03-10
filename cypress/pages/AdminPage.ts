export class AdminPage {
  adminTab = "span";
  addBtn = "button";
  recordCount = "span";
  usernameSearchInput = ".oxd-input-group";
  searchBtn = "button";
  deleteBtn = "button:has(.bi-trash)";
  Btn = "button";
  successMsg = "Successfully Deleted";

  navigate() {
    cy.contains(this.adminTab, "Admin").click();
  }

  getCount() {
    return cy
      .contains(this.recordCount, "Records Found", { timeout: 15000 }) // waits up to 15s
      .should("be.visible") // ensures it's visible
      .invoke("text")
      .then((text) => {
        // Extract the first number from "(number) Records Found"
        const match = text.match(/\d+/);
        const count = match ? parseInt(match[0], 10) : 0;
        return count;
      });
  }

  clickAdd() {
    cy.contains(this.addBtn, "Add").click();
  }

  searchUser(username: string) {
    cy.contains(this.usernameSearchInput, "Username")
      .find("input")
      .type(username);
    cy.contains(this.searchBtn, "Search").click();
  }
  deleteUser() {
    cy.get(this.deleteBtn).first().click();
  }
  confirmDelete() {
    cy.contains(this.Btn, "Delete").click();
    cy.contains(this.successMsg, { timeout: 10000 }).should("be.visible");
  }
  reset() {
    cy.contains(this.Btn, " Reset ", { timeout: 10000 })
      .should("be.visible")
      .and("not.be.disabled")
      .click();
  }
}
