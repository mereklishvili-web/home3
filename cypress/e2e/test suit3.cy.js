describe('template spec', () => {


  beforeEach(() => {
   
    cy.visit('http://automationexercise.com')
    
    
    cy.url().should('include', 'automationexercise.com')
  })

  it('Register a new user successfully', () => {

    cy.contains('Signup / Login').click()
    cy.contains('New User Signup!').should('be.visible')

    const email = `test${Date.now()}@mail.com`
    cy.get('input[name="name"]').type('Test User')
    cy.get('input[data-qa="signup-email"]').type(email)

    cy.get('button[data-qa="signup-button"]').click()


    cy.contains('Enter Account Information').should('be.visible')

  
    cy.get('#id_gender1').check()
    cy.get('#password').type('Test1234!')
    cy.get('#days').select('10')
    cy.get('#months').select('May')
    cy.get('#years').select('1995')

 
    cy.get('#newsletter').check()
    cy.get('#optin').check()

 
    cy.get('#first_name').type('Test')
    cy.get('#last_name').type('User')
    cy.get('#company').type('Test Company')
    cy.get('#address1').type('123 Test Street')
    cy.get('#address2').type('Apartment 1')
    cy.get('#country').select('Canada')
    cy.get('#state').type('Ontario')
    cy.get('#city').type('Toronto')
    cy.get('#zipcode').type('12345')
    cy.get('#mobile_number').type('1234567890')

  
    cy.get('button[data-qa="create-account"]').click()

   
    cy.contains('Account Created!').should('be.visible')

 
    cy.get('a[data-qa="continue-button"]').click()


    cy.contains('Logged in as').should('be.visible')

  })

})

