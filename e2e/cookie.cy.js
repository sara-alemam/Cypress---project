
import 'cypress-v10-preserve-cookie'
describe('Trello API Tests', () => {

  const baseUrl = 'https://api.trello.com/1'
  const auth = {
    key: Cypress.env('key'),
    token: Cypress.env('token')
  }
  let boardId

  it('Create Board', () => {
    cy.request({
      method: 'POST',
      url: `${baseUrl}/boards/`,
      qs: { ...auth, name: 'Cypress API Board' }
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body.name).to.eq('Cypress API Board')
      boardId = res.body.id
    })
  })

  it('Get Board', () => {
    cy.request({
      method: 'GET',
      url: `${baseUrl}/boards/${boardId}`,
      qs: auth
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body.id).to.eq(boardId)
    })
  })

  it('Update Board', () => {
    cy.request({
      method: 'PUT',
      url: `${baseUrl}/boards/${boardId}`,
      qs: { ...auth, name: 'Updated Board' }
    }).then((res) => {
      expect(res.status).to.eq(200)
      expect(res.body.name).to.eq('Updated Board')
    })
  })

  it('Delete Board', () => {
    cy.request({
      method: 'DELETE',
      url: `${baseUrl}/boards/${boardId}`,
      qs: auth
    }).then((res) => {
      expect(res.status).to.eq(200)
    })
  })

})