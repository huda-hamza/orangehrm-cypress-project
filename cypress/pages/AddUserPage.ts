export class AddUserPage {
  saveBtn = "button";
  dropdown = ".oxd-select-text";
  dropdownOption = ".oxd-select-option";
  employeeNameInput = 'input[placeholder="Type for hints..."]';
  usernameInput = 'input[autocomplete="off"]';
  passwordInput = 'input[type="password"]';
  successMsg = "Successfully Saved";

  fillForm(username: string, password: string) {
    // User Role
    cy.get(this.dropdown).first().click();
    cy.contains(this.dropdownOption, "ESS").click();

    // Employee Name
    cy.get(this.employeeNameInput).type("Timoth");
    cy.contains("Timoth").click();

    // Status
    cy.get(this.dropdown).eq(1).click();
    cy.contains(this.dropdownOption, "Enabled").click();

    // Username
    cy.get(this.usernameInput).eq(0).type(username);

    // Password + Confirm
    cy.get(this.passwordInput).eq(0).type(password);
    cy.get(this.passwordInput).eq(1).type(password);

    //save and validation
    cy.contains(this.saveBtn, "Save").click();
    cy.contains(this.successMsg, { timeout: 15000 }).should("be.visible");
  }
}
