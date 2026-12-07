
import { registerSelectors } from '../selectors/registerSelectors';

class RegisterAssertions {

  verifyRegisterPage() {
    cy.url().should('include', '/register');
    cy.contains('Create an account').should('be.visible');
  }

  verifyFormFields() {
    cy.get(registerSelectors.nameInput).should('be.visible');
    cy.get(registerSelectors.emailInput).should('be.visible');
    cy.get(registerSelectors.passwordInput).should('be.visible');
    cy.get(registerSelectors.confirmPasswordInput).should('be.visible');
  }

  verifyStillOnRegisterPage() {
    cy.url().should('include', '/register');
  }

  verifySignInNavigation() {
    cy.url().should('include', '/login');
  }

  verifySuccessfulRegistration() {
    cy.url().should('not.include', '/register');
  }

}
export default RegisterAssertions;
