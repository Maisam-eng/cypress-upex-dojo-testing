
Cypress.Commands.add('getByTestId', (testId) => {
  return cy.get(`[data-testid="${testId}"]`);
});

Cypress.Commands.add('login', (
  email = 'testuser@upex.dev',
  password = 'Test123!'
) => {
  return cy.request({
    method: 'POST',
    url: '/api/auth/login',
    body: {
      email,
      password
    },
    failOnStatusCode: false
  });
});
