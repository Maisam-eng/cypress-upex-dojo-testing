
import RegisterHelper from '../../support/actions/RegisterHelper';
import RegisterAssertions from '../../support/assertions/RegisterAssertions';
import LogoutHelper from '../../support/actions/LogoutHelper';
const registerHelper = new RegisterHelper();
const registerAssertions = new RegisterAssertions();
const logoutHelper = new LogoutHelper();
describe('Registration Tests', () => {

  beforeEach(() => {
    registerHelper.visitRegisterPage();

    registerAssertions.verifyRegisterPage();
    registerAssertions.verifyFormFields();
  });



it('REGISTER-01 - should register, logout, and login again with the same credentials', () => {

  const uniqueEmail = `cypress_${Date.now()}@example.com`;
  const password = 'Test123!';

  // Step 1: Register a new account
  registerHelper.fillRegistrationForm(
    'Cypress Test User',
    uniqueEmail,
    password,
    password
  );

  registerHelper.submitRegistration();

  // Step 2: Verify successful registration
  cy.url().should('include', '/dashboard');

  // Step 3: Logout
  logoutHelper.logout();

  // Step 4: Verify redirect to Home page after logout
  cy.url().should('eq', 'https://dojo.upexgalaxy.com/');

  // Step 5: Navigate to Login page
  cy.visit('/login');

  cy.url().should('include', '/login');

  // Step 6: Login using the same registration credentials
  cy.getByTestId('login-email-input')
    .should('be.visible')
    .type(uniqueEmail);

  cy.getByTestId('login-password-input')
    .should('be.visible')
    .type(password);

  cy.getByTestId('login-submit-button')
    .should('be.visible')
    .click();

  // Step 7: Verify successful login
  cy.url().should('include', '/dashboard');

});

  // REG-02: Empty Form
  it('REG-02 - should validate required fields when submitting an empty form', () => {

    registerHelper.submitRegistration();

    registerAssertions.verifyStillOnRegisterPage();
  });

  // REG-03: Invalid Email
  it('REG-03 - should reject an invalid email format', () => {

    registerHelper.fillRegistrationForm(
      'Cypress Test User',
      'invalid-email',
      'Test123!',
      'Test123!'
    );

    registerHelper.submitRegistration();

    registerAssertions.verifyStillOnRegisterPage();
  });

  // REG-04: Short Password
  it('REG-04 - should reject a password shorter than 6 characters', () => {

    registerHelper.fillRegistrationForm(
      'Cypress Test User',
      `short_${Date.now()}@example.com`,
      '123',
      '123'
    );

    registerHelper.submitRegistration();

    registerAssertions.verifyStillOnRegisterPage();
  });

  // REG-05: Password Mismatch
  it('REG-05 - should reject mismatched passwords', () => {

    registerHelper.fillRegistrationForm(
      'Cypress Test User',
      `mismatch_${Date.now()}@example.com`,
      'Test123!',
      'Different123!'
    );

    registerHelper.submitRegistration();

    registerAssertions.verifyStillOnRegisterPage();
  });

  // REG-06: Existing Email
  it('REG-06 - should reject an already registered email', () => {

    registerHelper.fillRegistrationForm(
      'Cypress Test User',
      'testuser@upex.dev',
      'Test123!',
      'Test123!'
    );

    registerHelper.submitRegistration();

    registerAssertions.verifyStillOnRegisterPage();
  });

  // REG-07: Sign In Navigation
  it('REG-07 - should navigate to Login page using Sign In link', () => {

    registerHelper.clickSignIn();

    registerAssertions.verifySignInNavigation();
  });

  // REG-08: Navbar Registration Navigation
  it('REG-08 - should navigate to Registration page using Navbar link', () => {

    registerHelper.visitHomePage();

    registerHelper.clickRegisterFromNavbar();

    registerAssertions.verifyRegisterPage();
  });

});
