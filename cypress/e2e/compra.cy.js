describe('Compra de produto', () => {

  it('Finalizar compra com sucesso', () => {

    cy.visit('https://www.saucedemo.com/')

    cy.get('[data-test="username"]')
      .type('standard_user')

    cy.get('[data-test="password"]')
      .type('secret_sauce')

    cy.get('[data-test="login-button"]')
      .click()

    cy.get('[data-test="add-to-cart-sauce-labs-backpack"]')
      .click()

    cy.get('.shopping_cart_link')
      .click()

    cy.get('[data-test="checkout"]')
      .click()

    cy.get('[data-test="firstName"]')
      .type('Danilo')

    cy.get('[data-test="lastName"]')
      .type('Teste')

    cy.get('[data-test="postalCode"]')
      .type('12345')

    cy.get('[data-test="continue"]')
      .click()

    cy.get('[data-test="finish"]')
      .click()

    cy.contains('Thank you for your order!')
  })

})