
class LogoutHelper {
  openUserMenu() {
    cy.getByTestId('user-menu-button')
      .first()
      .should('be.visible')
      .click();
  }

  clickLogout() {
    cy.getByTestId('nav-logout-button')
      .should('be.visible')
      .click();
  }

  logout() {
    this.openUserMenu();
    this.clickLogout();
  }
}

export default LogoutHelper;
