Cypress.Commands.add('loginAsDemo', () => {
  cy.visit('/auth');
  cy.get('#auth-email').clear().type('student.ipz@student.uzhnu.edu.ua');
  cy.get('#auth-password').clear().type('123456');
  cy.contains('button', 'Увійти до StudyFlow').click();
  cy.url().should('include', '/dashboard');
});
