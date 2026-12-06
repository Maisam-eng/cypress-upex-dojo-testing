
class LogoutAssertions {
  verifyUserMenuVisible() {
    cy.getByTestId('user-menu-dropdown').should('be.visible');
  }

  verifyLogoutButtonVisible() {
    cy.getByTestId('nav-logout-button').should('be.visible');
  }
verifyRedirectAfterLogout() {
  cy.url().should('eq', 'https://dojo.upexgalaxy.com/');
}

verifyRedirectToLogin() {
  cy.url().should('include', '/login');
}

  verifyRedirectToDashboard() {
    cy.url().should('include', '/dashboard');
  }
}

export default LogoutAssertions;
