import { profileSelectors } from '../selectors/profileSelectors';

class ProfileHelper {
  visitProfilePage() {
    cy.visit('/dashboard/profile');
  }

  clickProfileNavigation() {
    cy.get(profileSelectors.profileNav)
      .should('be.visible')
      .click();
  }
}

export default ProfileHelper;