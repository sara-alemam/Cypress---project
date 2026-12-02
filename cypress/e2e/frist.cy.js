
import { boards } from "../pageObject/boards.js";
import Login from "../pageObject/loginn.js";
const loginPage = new Login();

// Logs in once and caches the cookies, so later tests skip the Atlassian login.
function loginToTrello(email, password) {
    cy.session('trelloLogin', () => {
        cy.visit('/');
        loginPage.loginButton(); // still on trello.com, so the normal import works here

        // The cy.origin() callback runs in isolation: variables and imports from
        // outside it are NOT available. Everything it needs must come through `args`.
        cy.origin('https://id.atlassian.com', { args: { email, password } }, ({ email, password }) => {
            // Atlassian's own page scripts sometimes throw errors; don't fail our test for them.
            // (This handler must be registered INSIDE cy.origin to apply to that site.)
            Cypress.on('uncaught:exception', () => false);

            cy.get('[data-testid="username"]', { timeout: 20000 }).should('be.visible').type(email);
            cy.get('#login-submit').click();
            cy.get('[data-testid="password"]', { timeout: 20000 }).should('be.visible').type(password, { log: false });
            cy.get('#login-submit').click();
        });

        // Wait until Atlassian has redirected back to Trello before the session is saved.
        // If Atlassian asks for an emailed verification code, type it by hand in the
        // `npx cypress open` browser within 3 minutes; the test continues after that.
        // Wait for the logged-in boards page (/u/<user>/boards) so all Trello cookies are set.
        cy.url({ timeout: 180000 }).should('match', /trello\.com\/u\//);
    }, { cacheAcrossSpecs: true });
}

// Opens Trello and waits until it really shows the logged-in boards page.
// (Trello may first bounce through id.atlassian.com to re-check the login.)
function openTrelloHome() {
    cy.visit('/');
    cy.url({ timeout: 60000 }).should('match', /trello\.com\/u\//);
}

describe('create and delete workspace ', function () {
    beforeEach('login', function () {
        loginToTrello(Cypress.env('email'), Cypress.env('password'));
        openTrelloHome(); // cy.session leaves a blank page, so open Trello again
    });

    it('create new workspace', function () {

        //new workspace
        boards.clickCreateButton();
        boards.choosecreateButton();
        boards.enterWorkSpaceName();
        boards.inputNameFiled();
        boards.inputchooseType();
        boards.submitButton();
        boards.showLaterBut();
    });
    //write this fun in console  setTimeout(() => { debugger; }, 3000);

    it('delete workspace', function () {

        //new workspace
        boards.clickCreateButton();
        boards.choosecreateButton();
        boards.enterWorkSpaceName();
        boards.inputNameFiled();
        boards.inputchooseType();
        boards.submitButton();
        boards.showLaterBut();

        //delete
        boards.chooseLastWorkSpace();
        cy.wait(3000);
        boards.settingButton();
        boards.chooseWorkspaceSitting();
        boards.deleteWorkspaceBut();
        boards.interWorkspaceName();
        boards.confirmDeleteBut();
    });


});
