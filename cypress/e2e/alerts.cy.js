describe('Alerts', () => {
  const url = 'https://demoqa.com/alerts';

  beforeEach(() => {
    cy.visit(url);
  });

  it('shows immediate alert text', () => {
    cy.on('window:alert', (t) => {
      expect(t).to.eq('You clicked a button');
    });
    cy.get('#alertButton').click();
  });

  it('shows delayed alert after 5 seconds', () => {
    cy.clock();
    cy.on('window:alert', (t) => {
      expect(t).to.eq('This alert appeared after 5 seconds');
    });
    cy.get('#timerAlertButton').click();
    cy.tick(5000);
  });

  it('confirm: OK path', () => {
    cy.on('window:confirm', (t) => {
      expect(t).to.eq('Do you confirm action?');
      return true;
    });
    cy.get('#confirmButton').click();
    cy.get('#confirmResult').should('contain', 'You selected Ok');
  });

  it('confirm: Cancel path', () => {
    cy.on('window:confirm', (t) => {
      expect(t).to.eq('Do you confirm action?');
      return false;
    });
    cy.get('#confirmButton').click();
    cy.get('#confirmResult').should('contain', 'You selected Cancel');
  });

  it('prompt: enters name and shows it on page', () => {
    cy.window().then((win) => {
      cy.stub(win, 'prompt').returns('Yurii');
    });
    cy.get('#promtButton').click();
    cy.get('#promptResult').should('contain', 'Yurii');
  });
});
