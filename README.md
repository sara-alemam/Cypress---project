🧪 Trello Test Automation with Cypress

End-to-end (E2E) and API test automation for Trello, built with Cypress and the Page Object Model (POM) design pattern.

The project combines UI testing and API testing in the same test flows. For example, it creates a workspace through the UI and verifies it through the API, or creates it through the API and deletes it through the UI.

📌 Features
E2E UI testing of real user flows on Trello
Page Object Model (POM): selectors and page actions are kept separate from the test logic, which makes the tests clean, reusable and easy to maintain
API testing with cy.request() against the Trello REST API
Hybrid API + UI tests: the API is used for fast setup, verification and cleanup around UI actions
Session caching with cy.session(): the test logs in once, and the session is reused across tests and spec files
Cross-origin login with cy.origin() to handle the Atlassian login page (id.atlassian.com)
Custom Cypress commands for login and API calls
Secure credentials: secrets are stored in cypress.env.json, which is excluded from Git
🛠 Tech Stack
Tool	Purpose
Cypress	Test framework (UI + API)
JavaScript	Programming language
Page Object Model	Design pattern for the UI layer
Trello REST API	API testing and test data setup and cleanup
✅ Test Scenarios
Authentication
Log in to Trello through the Atlassian login page
Cache the session so the tests don't log in again before each test
Workspace (UI)
Create a new workspace (name and type)
Delete a workspace from the workspace settings
Workspace (API + UI)
Scenario	Create	Verify	Delete
UI → API	UI (POM)	API: GET /members/me/organizations	API: DELETE /organizations/{id}
API → UI	API: POST /organizations	API (after the UI deletion)	U
