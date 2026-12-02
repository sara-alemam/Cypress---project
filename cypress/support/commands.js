import { login } from '../pageObject/loginn'
// ================= Login =================
Cypress.Commands.add('login', () => {
  cy.session('trelloLogin', () => {
    cy.visit('/')
    login.loginButton()

    cy.origin(
      'https://id.atlassian.com',
      { args: { email: Cypress.env('email'), password: Cypress.env('password') } },
      ({ email, password }) => {
        cy.get('[data-testid="username"]', { timeout: 30000 }).should('be.visible').type(email)
        cy.get('#login-submit').click()
        cy.get('[data-testid="password"]', { timeout: 30000 }).should('be.visible').type(password, { log: false })
        cy.get('#login-submit').click()
      }
    )

    cy.location('hostname', { timeout: 30000 }).should('include', 'trello.com')
  }, { cacheAcrossSpecs: true })
})

// commands for API
Cypress.Commands.add('deleteWorkspaceAPI', (id) => {
  return cy.request({
    method: 'DELETE',
    url: `https://api.trello.com/1/organizations/${id}`,
    qs: auth()
  })
})

Cypress.Commands.add('getMyWorkspacesAPI', () => {
  return cy.request({
    method: 'GET',
    url: 'https://api.trello.com/1/members/me/organizations',
    qs: auth()
  })
})