
import { loginSelectors } from '../selectors/loginSelectors';

class LoginHelper {

  visitLoginPage() {
    cy.visit('/login');
  }

  enterEmail(email) {
    cy.get(loginSelectors.emailInput)
      .clear()
      .type(email);
  }

  enterPassword(password) {
    cy.get(loginSelectors.passwordInput)
      .clear()
      .type(password);
  }

  clickSignIn() {
    cy.get(loginSelectors.submitButton).click();
  }

  login(email, password) {
    this.visitLoginPage();
    this.enterEmail(email);
    this.enterPassword(password);
    this.clickSignIn();
  }
}

export default LoginHelper;
