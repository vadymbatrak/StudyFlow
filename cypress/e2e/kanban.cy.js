describe('E2E: Повний цикл CRUD на Kanban-дошці лабораторних робіт', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.loginAsDemo();
    cy.contains('a', 'Завдання та лаби').click();
    cy.url().should('include', '/tasks');
  });

  it('створює нову роботу, фільтрує, переміщує між колонками та видаляє її', () => {
    const taskTitle = `E2E Лаб №9 (${Date.now()})`;

    cy.intercept('GET', '**/api/tasks').as('getTasks');
    cy.intercept('PATCH', '**/api/tasks/*').as('patchTask');
    cy.intercept('DELETE', '**/api/tasks/*').as('deleteTask');

    // 1. Створення задачі
    cy.contains('button', '+ Додати роботу').click();
    cy.get('#new-task-title').type(taskTitle);
    cy.get('#new-task-subject').select('Веб-технології');
    cy.get('#new-task-days').clear().type('2');
    cy.get('#new-task-points').clear().type('10');
    cy.contains('button', 'Зберегти').click();

    cy.contains('[data-testid="task-card"]', taskTitle).should('be.visible');

    // 2. Перевірка фільтрації за предметом
    cy.contains('button', 'Бази даних').click();
    cy.contains(taskTitle).should('not.exist');
    cy.contains('button', 'Веб-технології').click();
    cy.contains('[data-testid="task-card"]', taskTitle).should('be.visible');
    cy.contains('button', 'Усі предмети').click();

    // 3. Переміщення картки в наступну колонку (Заплановано → У роботі)
    cy.contains('[data-testid="task-card"]', taskTitle)
      .find('button[title="Наступний статус"]')
      .click();
    cy.wait('@patchTask');

    // 4. Перевірка збереження після перезавантаження сторінки
    cy.reload();
    cy.wait('@getTasks');
    cy.contains('[data-testid="task-card"]', taskTitle).should('be.visible');

    // 5. Видалення тестової задачі
    cy.contains('[data-testid="task-card"]', taskTitle)
      .find('button[title="Видалити задачу"]')
      .click();
    cy.wait('@deleteTask');
    cy.contains(taskTitle).should('not.exist');
  });
});