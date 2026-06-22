describe('Amazon Text Verification Test', () => {
  it('Visits Amazon and checks for the word Amazon', () => {
    cy.visit('https://amazon.com')
    
    cy.get('body').should('include.text', 'Amazon')
  })
})