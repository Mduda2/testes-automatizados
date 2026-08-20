describe('Adicionar produtos no carrinho', () => {
  beforeEach(() => {
    cy.visit('https://automationpratice.com.br/cartTwo')
  })

  it('deve acessar o carrinho', () => {
    cy.url().should('include', '/cartTwo')
  })

  it('deve clicar no botão de adicicionar produtos no carrinho', () => {
    cy.get('.input-group-button .button').first().click()
  })

  it('deve validar o total dos produtos no carrinho', () => {
    const paraCentavos = (valor) => Math.round(Number(valor.replace(/[^\d,.-]/g, '').replace(',', '.')) * 100)

    cy.get('table tbody tr').then(($produtos) => {
      let somaDosProdutos = 0

      $produtos.each((_, produto) => {
        const colunas = produto.querySelectorAll('td')
        const precoUnitario = paraCentavos(colunas[2].innerText)
        const quantidade = Number(colunas[3].querySelector('input').value)
        const totalDoProduto = paraCentavos(colunas[4].innerText)

        expect(totalDoProduto).to.eq(precoUnitario * quantidade)
        somaDosProdutos += totalDoProduto
      })

      cy.contains('p', 'Total')
        .next('p')
        .invoke('text')
        .then((totalDoCarrinho) => {
          expect(somaDosProdutos).to.eq(paraCentavos(totalDoCarrinho))
        })
    })
  })
  
})