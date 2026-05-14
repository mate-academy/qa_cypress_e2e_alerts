describe('Cypress application', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should have the ability to assert automatically resolved alerts', () => {
    cy.on('window:alert', (text) => {
      expect(text).to.contains('You clicked a button');
    });

    cy.get('#alertButton').click();
  });

  it('should have the ability to assert scheduled allert', () => {
    const alertStub = cy.stub().as('myAlert');
    cy.on('window:alert', alertStub);

    cy.get('#timerAlertButton').click();
    cy.get('@myAlert', { timeout: 7000 })
      .should('be.calledWith', 'This alert appeared after 5 seconds');
  });

  it('should autimatically resolve alerts', () => {
    cy.on('window:confirm', (text) => {
      expect(text).to.contains('Do you confirm action?');
    });

    cy.get('#confirmButton').click();

    cy.get('#confirmResult')
      .should('contain', 'You selected Ok');
  });

  it('should have the ability to Cancel alerts', () => {
    cy.on('window:confirm', (text) => {
      expect(text).to.contains('Do you confirm action?');
      return false;
    });

    cy.get('#confirmButton').click();

    cy.get('#confirmResult')
      .should('contain', 'You selected Cancel');
  });

  it('should have the ability to enter text to alert', () => {
    const name = 'Gandalf';

    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(name);
    });

    cy.get('#promtButton').click();

    cy.get('#promptResult')
      .should('contain', `You entered ${name}`);
  });
});
