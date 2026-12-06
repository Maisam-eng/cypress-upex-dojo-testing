
import LoginHelper from '../../support/actions/LoginHelper';
import LoginAssertions from '../../support/assertions/LoginAssertions';

const loginHelper = new LoginHelper();
const loginAssertions = new LoginAssertions();

describe('Login Page Tests', () => {

  beforeEach(() => {
    cy.visit('/login');
  });

  // LOGIN-01: Login with valid credentials
  it('LOGIN-01 - should login successfully with valid credentials', () => {
    loginHelper.enterEmail('testuser@upex.dev');
    loginHelper.enterPassword('Test123!');
    loginHelper.clickSignIn();

    loginAssertions.verifySuccessfulLogin();
  });

  // LOGIN-02: Login with invalid email
  it('LOGIN-02 - should reject an invalid email format', () => {
    loginHelper.enterEmail('invalid-email');
    loginHelper.enterPassword('Test123!');

    loginAssertions.verifyInvalidEmailFormat();
  });

  // LOGIN-03: Login with invalid password
  it('LOGIN-03 - should reject an incorrect password', () => {
    loginHelper.enterEmail('testuser@upex.dev');
    loginHelper.enterPassword('WrongPassword123!');
    loginHelper.clickSignIn();

    loginAssertions.verifyLoginPageVisible();
  });

  // LOGIN-04: Submit empty login form
  it('LOGIN-04 - should prevent submission when all fields are empty', () => {
    cy.get('[data-testid="login-submit-button"]').click();

    loginAssertions.verifyEmptyEmail();
  });

  // LOGIN-05: Submit form with empty password
  it('LOGIN-05 - should prevent submission when password is empty', () => {
    loginHelper.enterEmail('testuser@upex.dev');
    cy.get('[data-testid="login-submit-button"]').click();

    loginAssertions.verifyEmptyPassword();
  });

});
