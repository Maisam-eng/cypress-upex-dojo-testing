
describe('Authentication API Tests', () => {

  const loginEndpoint = '/api/auth/login';

  it('API-LOGIN-01 - should login with valid credentials', () => {

    cy.request({
      method: 'POST',
      url: loginEndpoint,
      body: {
        email: 'testuser@upex.dev',
        password: 'Test123!'
      },
      failOnStatusCode: false
    }).then((response) => {

      cy.log(`Status: ${response.status}`);
      cy.log(JSON.stringify(response.body));

      expect(response.status).to.eq(200);
      expect(response.body).to.exist;

    });

  });

  it('API-LOGIN-02 - should reject invalid password', () => {

    cy.request({
      method: 'POST',
      url: loginEndpoint,
      body: {
        email: 'testuser@upex.dev',
        password: 'WrongPassword123!'
      },
      failOnStatusCode: false
    }).then((response) => {

      cy.log(`Status: ${response.status}`);
      cy.log(JSON.stringify(response.body));

      expect(response.status).not.to.eq(200);

    });

  });

  it('API-LOGIN-03 - should reject missing credentials', () => {

    cy.request({
      method: 'POST',
      url: loginEndpoint,
      body: {},
      failOnStatusCode: false
    }).then((response) => {

      cy.log(`Status: ${response.status}`);
      cy.log(JSON.stringify(response.body));

      expect(response.status).not.to.eq(200);

    });

  });

});
