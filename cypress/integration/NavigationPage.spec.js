/// <reference types="Cypress" />
describe('Navigation', () => {
  it('opens discovery directly and filters categories', () => {
    cy.visit('http://localhost:3000/')
    cy.contains('Find creators').click()
    cy.contains('Discover creators').should('be.visible')
    cy.contains('button', 'Food').click().should('have.attr', 'aria-pressed', 'true')
    cy.get('[aria-label="Main navigation"]').contains('Favourites').click()
    cy.contains('Your favourites start here').should('be.visible')
    cy.get('[aria-label="Main navigation"]').contains('Discover').click()
    cy.contains('button', 'Food').should('have.attr', 'aria-pressed', 'true')
  })
})
