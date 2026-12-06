
import { loginSelectors } from '../selectors/loginSelectors';

class LoginAssertions {

  verifyLoginPageVisible() {
    cy.get(loginSelectors.page).should('be.visible');
  }

  verifySuccessfulLogin() {
    cy.url().should('include', '/dashboard');
  }

  verifyInvalidEmailFormat() {
    cy.get(loginSelectors.emailInput).then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  }

  verifyEmptyEmail() {
    cy.get(loginSelectors.emailInput).then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  }

  verifyEmptyPassword() {
    cy.get(loginSelectors.passwordInput).then(($input) => {
      expect($input[0].checkValidity()).to.be.false;
    });
  }
}

export default LoginAssertions;
