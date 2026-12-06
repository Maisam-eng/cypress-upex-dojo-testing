import LoginHelper from '../../support/actions/LoginHelper';
import ProfileHelper from '../../support/actions/ProfileHelper';
import ProfileAssertions from '../../support/assertions/ProfileAssertions';

const loginHelper = new LoginHelper();
const profileHelper = new ProfileHelper();
const profileAssertions = new ProfileAssertions();

describe('Profile Page Tests', () => {
  beforeEach(() => {
    cy.visit('/login');

    loginHelper.enterEmail('testuser@upex.dev');
    loginHelper.enterPassword('Test123!');
    loginHelper.clickSignIn();

    cy.url().should('include', '/dashboard');
  });

  it('PROFILE-01 - should display the profile page', () => {
    profileHelper.visitProfilePage();
    profileAssertions.verifyProfilePageVisible();
  });

  it('PROFILE-02 - should display correct profile name and email', () => {
    profileHelper.visitProfilePage();

    profileAssertions.verifyProfileName();
    profileAssertions.verifyProfileEmail();
  });

  it('PROFILE-03 - should display the user avatar', () => {
    profileHelper.visitProfilePage();

    profileAssertions.verifyProfileAvatar();
  });

  it('PROFILE-04 - should display account information', () => {
    profileHelper.visitProfilePage();

    profileAssertions.verifyAccountInformation();
  });

  it('PROFILE-05 - should navigate to the profile page', () => {
    profileHelper.clickProfileNavigation();

    cy.url().should('include', '/dashboard/profile');
    profileAssertions.verifyProfilePageVisible();
  });
});