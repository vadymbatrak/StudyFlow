describe('StudyFlow Smoke E2E Test', () => {
  it('loads the application entry page', () => {
    cy.visit('/');
    cy.contains('StudyFlow').should('be.visible');
  });
});
