
import LoginHelper from '../../support/actions/LoginHelper';
import LogoutHelper from '../../support/actions/LogoutHelper';
import LogoutAssertions from '../../support/assertions/LogoutAssertions';

const loginHelper = new LoginHelper();
const logoutHelper = new LogoutHelper();
const logoutAssertions = new LogoutAssertions();

describe('Logout Page Tests', () => {
  beforeEach(() => {
    cy.visit('/login');
    loginHelper.enterEmail('testuser@upex.dev');
    loginHelper.enterPassword('Test123!');
    loginHelper.clickSignIn();

    cy.url().should('include', '/dashboard');
  });

  it('LOGOUT-01 - should logout successfully', () => {
    logoutHelper.openUserMenu();
    logoutAssertions.verifyLogoutButtonVisible();

    logoutHelper.clickLogout();

    logoutAssertions.verifyRedirectAfterLogout();
  });

  it('LOGOUT-02 - should redirect to home after logout', () => {
    logoutHelper.logout();

    logoutAssertions.verifyRedirectAfterLogout();
  });

  it('LOGOUT-03 - should prevent access to dashboard after logout', () => {
    logoutHelper.logout();

    logoutAssertions.verifyRedirectAfterLogout();

    cy.visit('/dashboard');

    logoutAssertions.verifyRedirectToLogin();
  });
});
