/// <reference types="Cypress" />
describe('InfluencerList', () => {
  it('supports search, favourites and sorting on the new discovery page', () => {
    cy.visit('http://localhost:3000/InfluencerList')
    cy.get('[aria-label="Search creators"]').type('Lena')
    cy.contains('1 creator found').should('be.visible')
    cy.get('[data-testid="like-button"]').first().click().should('have.attr', 'aria-pressed', 'true')
    cy.get('[aria-label="Main navigation"]').contains('Favourites').click()
    cy.contains('@Lena').should('be.visible')
    cy.get('[data-testid="like-button"]').first().click()
    cy.contains('Your favourites start here').should('be.visible')
    cy.get('[aria-label="Main navigation"]').contains('Discover').click()
    cy.contains('Reset filters').click()
    cy.get('select').last().select('high')
    cy.contains('21 creators found').should('be.visible')
  })
})
