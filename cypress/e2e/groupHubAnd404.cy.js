describe('E2E: Груповий хаб (конспекти, проєкти) та сторінка 404', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.loginAsDemo();
  });

  it('додає новий конспект у Груповому хабі та оновлює статус командного проєкту', () => {
    const noteTitle = `E2E Конспект Cypress (${Date.now()})`;

    cy.contains('a', 'Груповий хаб').click();
    cy.url().should('include', '/groups');
    cy.contains('База знань та конспектів групи').should('be.visible');

    // Додавання конспекту
    cy.contains('button', '+ Завантажити конспект').click();
    cy.get('#note-title').type(noteTitle);
    cy.get('#note-subject').select('Веб-технології');
    cy.contains('button', 'Додати').click();

    cy.contains(noteTitle).should('be.visible');

    // Оновлення статусу етапу командного проєкту кліком
    cy.contains('Командний проєкт: Веб-портал факультету')
      .parent()
      .find('button')
      .first()
      .then(($btn) => {
        const beforeText = $btn.text();
        cy.wrap($btn).click();
        cy.wrap($btn).should(($after) => {
          expect($after.text()).not.to.equal(beforeText);
        });
      });
  });

  it('відкриває сторінку 404 для неіснуючого маршруту та повертає на дашборд', () => {
    cy.visit('/non-existent-page-e2e');
    cy.contains('404').should('be.visible');
    cy.contains('Сторінку не знайдено').should('be.visible');

    cy.contains('На головний дашборд').click();
    cy.url().should('include', '/dashboard');
  });
});
