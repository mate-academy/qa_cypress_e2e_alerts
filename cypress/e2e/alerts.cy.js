// cypress/e2e/alerts.cy.js
describe('Cypress application', () => {
  before(() => {
    cy.visit('https://demoqa.com/alerts');
  });

  it('should have the ability to assert automatically resolved alerts', () => {
    cy.window().then((win) => {
      cy.stub(win, 'alert').as('alert');
    });

    cy.get('#alertButton').click();

    cy.get('@alert')
      .should('have.been.calledOnceWith', 'You clicked a button');
  });

  it('should have the ability to assert scheduled alert', () => {
    cy.window().then((win) => {
      cy.stub(win, 'alert').as('timerAlert');
    });

    cy.get('#timerAlertButton').click();

    cy.get('@timerAlert', { timeout: 7000 })
      .should(
        'have.been.calledOnceWith',
        'This alert appeared after 5 seconds'
      );
  });

  it('should automatically resolve alerts', () => {
    cy.on('window:confirm', (text) => {
      expect(text).to.equal('Do you confirm action?');
      return true; // press OK
    });

    cy.get('#confirmButton').click();
    cy.get('#confirmResult').should('have.text', 'You selected Ok');
  });

  it('should have the ability to Cancel alerts', () => {
    cy.on('window:confirm', (text) => {
      expect(text).to.equal('Do you confirm action?');
      return false; // press Cancel
    });

    cy.get('#confirmButton').click();
    cy.get('#confirmResult').should('have.text', 'You selected Cancel');
  });

  it('should have the ability to enter text to alert', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt')
        .returns('Cypress Test')
        .as('prompt');
    });

    cy.get('#promtButton').click();

    cy.get('@prompt')
      .should('have.been.calledOnceWith', 'Please enter your name');

    cy.get('#promptResult').should('have.text', 'You entered Cypress Test');
  });
});
