import { LoginPage } from "../../pages/LoginPage";
import { AdminPage } from "../../pages/AdminPage";
import { AddUserPage } from "../../pages/AddUserPage";

describe("OrangeHRM Admin Flow", () => {
  const loginPage = new LoginPage();
  const adminPage = new AdminPage();
  const addUserPage = new AddUserPage();
  const newUser = "testUser" + Date.now();

  let userData: any;

  before(() => {
    cy.fixture("userData").then((data) => {
      userData = data;
    });
  });

  beforeEach(() => {
    cy.visit("/");
    loginPage.login(userData.adminUser, userData.adminPassword);
  });

  it("should add and delete a user", () => {
    adminPage.navigate();

    adminPage.getCount().then((initialCount) => {
      cy.log("Initial Count:", initialCount);

      adminPage.clickAdd();
      addUserPage.fillForm(newUser, userData.newUserPassword);

      adminPage.getCount().should((newCount) => {
        expect(newCount).to.eq(initialCount + 1);
      });

      // Search for the created user
      adminPage.searchUser(newUser);

      // Delete the user
      adminPage.deleteUser();

      // Confirm deletion popup
      adminPage.confirmDelete();
      adminPage.reset();

      // Verify count decreased
      adminPage.getCount().should((finalCount) => {
        expect(finalCount).to.eq(initialCount);
      });
    });
  });
});
