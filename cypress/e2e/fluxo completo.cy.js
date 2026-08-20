describe('Fluxo completo de compra', () => {
  it('deve fazer login e concluir uma compra', () => {
    cy.visit('https://automationpratice.com.br/login')
    cy.get('#user').type('usuario@teste.com')
    cy.get('#password').type('senha123')
    cy.get('#btnLogin').click()
    cy.get('#swal2-title').should('be.visible')

    cy.visit('https://automationpratice.com.br/cartTwo')
    cy.contains('a:visible', 'Proceed to Checkout').click()
    cy.url().should('include', '/checkout-one')

    cy.get('input[placeholder="First name"]').type('Maria')
    cy.get('input[placeholder="Last name"]').type('Silva')
    cy.get('input[placeholder="Company Name"]').type('Empresa Teste')
    cy.get('input[placeholder="info@gmail.com"]').type('maria.silva@example.com')
    cy.contains('label', 'Country*').parent().find('select').select('usa')
    cy.contains('label', 'State/City*').parent().find('select').select('Afghanistan')
    cy.get('input[placeholder="Enter Your zipcode"]').type('12345')
    cy.get('input[placeholder="Enter your address here.."]').type('Rua de Teste, 123')
    cy.get('textarea[placeholder="Order notes"]').type('Pedido realizado em teste automatizado')

    cy.contains('button', 'Save').click()
    cy.get('input[type="radio"]').eq(1).check()
    cy.contains('button', 'Place Order').click()

    cy.contains('Order success!').should('be.visible')
  })
})
