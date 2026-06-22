Cypress.Commands.add('login', (email, password) => {
    cy.contains('Signup / Login').click()
    cy.get('.login-form input[type="email"]').type(email)
    cy.get('.login-form input[type="password"]').type(password)
    cy.get('.login-form button').click()
})