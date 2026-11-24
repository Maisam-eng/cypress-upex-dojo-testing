
describe('UPEX DOJO - Login API Tests', () => {

  // Test 1: Login with valid credentials
  it('Should login successfully with valid credentials', () => {

    cy.login().then((response) => {

      expect(response.status).to.eq(200)
      expect(response.body).to.have.property('access_token')
      expect(response.body.token_type).to.eq('Bearer')

    })

  })


  // Test 2: Login with invalid credentials
  it('Should reject invalid credentials', () => {

    cy.login('error@email.com', 'error111').then((response) => {

      expect(response.status).to.not.eq(200)

    })

  })


  // Test 3: Login with empty email
  it('Should reject empty email', () => {

    cy.login('', 'Test123!').then((response) => {

      expect(response.status).to.not.eq(200)

    })

  })


  // Test 4: Login with empty password
  it('Should reject empty password', () => {

    cy.login('testuser@upex.dev', '').then((response) => {

      expect(response.status).to.not.eq(200)

    })

  })


})
