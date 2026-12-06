import { profileSelectors } from '../selectors/profileSelectors';

class ProfileAssertions {
  verifyProfilePageVisible() {
    cy.get(profileSelectors.page).should('be.visible');
  }

  verifyProfileName() {
    cy.get(profileSelectors.name)
      .should('be.visible')
      .and('contain.text', 'Test User');
  }

  verifyProfileEmail() {
    cy.get(profileSelectors.email)
      .should('be.visible')
      .and('contain.text', 'testuser@upex.dev');
  }

  verifyProfileAvatar() {
    cy.get(profileSelectors.avatar)
      .should('be.visible')
      .and('contain.text', 'TU');
  }

  verifyAccountInformation() {
    cy.get(profileSelectors.joined)
      .should('be.visible')
      .and('contain.text', 'February 10, 2026');

    cy.get(profileSelectors.id)
      .should('be.visible')
      .invoke('text')
      .should('not.be.empty');

    cy.get(profileSelectors.updated)
      .should('be.visible')
      .and('contain.text', 'February 10, 2026');
  }
}

export default ProfileAssertions;