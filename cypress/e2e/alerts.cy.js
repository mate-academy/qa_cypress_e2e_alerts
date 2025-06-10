/// <reference types="cypress" />

describe('DemoQA Alerts Automation', () => {
  beforeEach(() => {
    cy.visit('https://demoqa.com/alerts'); // Navigate to Alerts page
  });

  it('should assert text inside the first alert', () => {
    cy.get('#alertButton').click(); // Click first button
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('You clicked a button'); // Validate alert text
    });
  });

  it('should assert delayed alert appears without arbitrary wait', () => {
    cy.get('#timerAlertButton').click(); // Click the second button
    cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('This alert appeared after 5 seconds'); // Validate alert text
    });
  });

  it('should assert confirmation alert and handle OK selection', () => {
    cy.get('#confirmButton').click(); // Click third button
    cy.on('window:confirm', (confirmText) => {
      expect(confirmText).to.equal('Do you confirm action?'); // Validate alert text
      return true; // Click OK
    });
    cy.get('#confirmResult').should('contain', 'You selected Ok'); // Validate confirmation result
  });

  it('should assert confirmation alert and handle Cancel selection', () => {
    cy.get('#confirmButton').click(); // Click third button
    cy.on('window:confirm', (confirmText) => {
      expect(confirmText).to.equal('Do you confirm action?'); // Validate alert text
      return false; // Click Cancel
    });
    cy.get('#confirmResult').should('contain', 'You selected Cancel'); // Validate cancellation result
  });

  it('should enter text in prompt alert and validate input', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('Csilla'); // Stub prompt input
    });
    cy.get('#promtButton').click(); // Click fourth button
    cy.get('#promptResult').should('contain', 'You entered Csilla'); // Validate input result
  });
});
