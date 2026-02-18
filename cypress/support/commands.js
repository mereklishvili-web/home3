// ***********************************************
// This example commands.js shows you how to
// create various custom commands and overwrite
// existing commands.
//
// For more comprehensive examples of custom
// commands please read more here:
// https://on.cypress.io/custom-commands
// ***********************************************
//
//
// -- This is a parent command --
// Cypress.Commands.add('login', (email, password) => { ... })
//
//
// -- This is a child command --
// Cypress.Commands.add('drag', { prevSubject: 'element'}, (subject, options) => { ... })
//
//
// -- This is a dual command --
// Cypress.Commands.add('dismiss', { prevSubject: 'optional'}, (subject, options) => { ... })
//
//
// -- This will overwrite an existing command --
// Cypress.Commands.overwrite('visit', (originalFn, url, options) => { ... })


Cypress.Commands.add('registerUser', (user) => {

  const email = `test${Date.now()}@mail.com`

  cy.contains('Signup / Login').click()
  cy.contains('New User Signup!').should('be.visible')

  cy.get('input[name="name"]').type(user.name)
  cy.get('input[data-qa="signup-email"]').type(email)
  cy.get('button[data-qa="signup-button"]').click()

  cy.contains('Enter Account Information').should('be.visible')

  cy.get('#id_gender1').check()
  cy.get('#password').type(user.password)
  cy.get('#days').select(user.day)
  cy.get('#months').select(user.month)
  cy.get('#years').select(user.year)

  cy.get('#newsletter').check()
  cy.get('#optin').check()

  cy.get('#first_name').type(user.firstName)
  cy.get('#last_name').type(user.lastName)
  cy.get('#company').type(user.company)
  cy.get('#address1').type(user.address1)
  cy.get('#address2').type(user.address2)
  cy.get('#country').select(user.country)
  cy.get('#state').type(user.state)
  cy.get('#city').type(user.city)
  cy.get('#zipcode').type(user.zipcode)
  cy.get('#mobile_number').type(user.mobileNumber)

  cy.get('button[data-qa="create-account"]').click()

})