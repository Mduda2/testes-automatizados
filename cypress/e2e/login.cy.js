describe('Login', () => {
  beforeEach(() => {
    cy.visit('https://automationpratice.com.br/login')
  })

  it('deve fazer login com credenciais válidas', () => {
    cy.get('#user').type('usuario@teste.com')
    cy.get('#password').type('senha123')
    cy.get('#btnLogin').click()

    cy.get('#swal2-title').should('be.visible')
  })

  it('deve mostrar erro com senha inválida', () => {
    cy.get('#user').type('usuario@teste.com')
    cy.get('#password').type('123')
    cy.get('#btnLogin').click()

   cy.get('.invalid_input')
      .should('be.visible')
      .and('contain', 'Senha inválida.')
  })

  it('deve mostrar erro com email inválido', () => {
   cy.get('#user').type('usuário.com.br')
   cy.get('#password').type('senha123')
   cy.get('#btnLogin').click()
  })

})