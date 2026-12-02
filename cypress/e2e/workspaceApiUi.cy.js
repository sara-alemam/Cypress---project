import { boards } from '../pageObject/boards'

describe('Workspace - API + UI', () => {

  beforeEach(() => {
    cy.login()
    cy.visit('/')
  })

  it('Create workspace by UI → verify by API → delete by API', () => {
    //POM Create workspace by UI
    boards.clickCreateButton()
    boards.choosecreateButton()
    boards.enterWorkSpaceName()
    boards.inputNameFiled()
    boards.inputchooseType()
    boards.submitButton()
    boards.showLaterBut()

    // verify by API
    cy.getMyWorkspacesAPI().then((res) => {
      expect(res.status).to.eq(200)
      const ws = res.body.find((w) => w.displayName === 'project2')
      expect(ws).to.exist

      // delete by API
      cy.deleteWorkspaceAPI(ws.id).its('status').should('eq', 200)
    })
  })

  it('Create workspace by API → delete by UI', () => {
    
    cy.createWorkspaceAPI('project2').then((res) => {
      expect(res.status).to.eq(200)
      const wsId = res.body.id

      //delete by UI
      cy.reload()
      boards.chooseLastWorkSpace()
      boards.settingButton()
      boards.chooseWorkspaceSitting()
      boards.deleteWorkspaceBut()
      boards.interWorkspaceName()
      boards.confirmDeleteBut()

      // delete by UI, so verify by API that the workspace is gone
      cy.getMyWorkspacesAPI().then((res) => {
        const ws = res.body.find((w) => w.id === wsId)
        expect(ws).to.be.undefined
      })
    })
  })

})