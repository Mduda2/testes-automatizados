describe('Carrinho de Compras', () => {
  beforeEach(() => {
    cy.visit('https://automationpratice.com.br/cartTwo')
  })

  it('deve acessar o carrinho', () => {
    cy.url().should('include', '/cartTwo')
  })

  it('deve clicar no botão de adicionar quantidade', () => {
    cy.get('.input-group-button .button').first().click()
  })
})