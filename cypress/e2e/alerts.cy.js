describe('Cypress application', () => {
  beforeEach(() => {
    cy.visit('/');
  });

  it('should have the ability to assert automatically resolved alerts', () => {
    cy.window().then((win) => {
      cy.stub(win, 'alert').as('windowAlert');
    });

    cy.get('#alertButton').click();
    cy.get('@windowAlert').should(
      'have.been.calledWith',
      'You clicked a button'
    );
  });

  it('should have the ability to assert scheduled allert', () => {
    cy.window().then((win) => {
      cy.stub(win, 'alert').as('windowAlertDelayed');
    });

    cy.get('#timerAlertButton').click();
    cy.get('@windowAlertDelayed', { timeout: 6000 }).should(
      'have.been.calledWith',
      'This alert appeared after 5 seconds'
    );
  });

  it('should autimatically resolve alerts', () => {
    cy.window().then((win) => {
      cy.stub(win, 'confirm').returns(true).as('windowConfirm');
    });

    cy.get('#confirmButton').click();
    cy.get('@windowConfirm').should(
      'have.been.calledWith',
      'Do you confirm action?'
    );
    cy.get('#confirmResult').should('contain.text', 'You selected Ok');
  });

  it('should have the ability to Cancel alerts', () => {
    cy.window().then((win) => {
      cy.stub(win, 'confirm').returns(false).as('windowConfirm');
    });

    cy.get('#confirmButton').click();
    cy.get('@windowConfirm').should(
      'have.been.calledWith',
      'Do you confirm action?'
    );
    cy.get('#confirmResult').should('contain.text', 'You selected Cancel');
  });

  it('should have the ability to enter text to alert', () => {
    const testName = 'Jane Smith';

    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns(testName).as('windowPrompt');
    });

    cy.get('#promtButton').click();
    cy.get('@windowPrompt').should(
      'have.been.calledWith',
      'Please enter your name'
    );
    cy.get('#promptResult').should('contain.text', `You entered ${testName}`);
  });
});
