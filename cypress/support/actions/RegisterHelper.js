
import { registerSelectors } from '../selectors/registerSelectors';

class RegisterHelper {

  visitRegisterPage() {
    cy.visit('/register');
  }

  visitHomePage() {
    cy.visit('/');
  }

  clickRegisterFromNavbar() {
    cy.get(registerSelectors.navRegisterLink)
      .should('be.visible')
      .click();
  }

  enterName(name) {
    cy.get(registerSelectors.nameInput)
      .clear()
      .type(name);
  }

  enterEmail(email) {
    cy.get(registerSelectors.emailInput)
      .clear()
      .type(email);
  }

  enterPassword(password) {
    cy.get(registerSelectors.passwordInput)
      .clear()
      .type(password);
  }

  enterConfirmPassword(password) {
    cy.get(registerSelectors.confirmPasswordInput)
      .clear()
      .type(password);
  }

  fillRegistrationForm(name, email, password, confirmPassword) {
    this.enterName(name);
    this.enterEmail(email);
    this.enterPassword(password);
    this.enterConfirmPassword(confirmPassword);
  }

  submitRegistration() {
    cy.get(registerSelectors.submitButton)
      .should('be.visible')
      .click();
  }


    clickSignIn() {
    cy.get(registerSelectors.signInLink)
        .filter(':visible')
        .last()
        .should('be.visible')
        .click();
    }

}

export default RegisterHelper;
