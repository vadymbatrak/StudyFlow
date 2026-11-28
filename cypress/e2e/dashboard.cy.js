describe('E2E: Головний дашборд, Smart Priority Score та таймер Pomodoro', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
    cy.loginAsDemo();
  });

  it('відображає KPI-метрики, пріоритетні дедлайни, прогрес та розклад пар', () => {
    cy.contains('Активні дедлайни').should('be.visible');
    cy.contains('Виконано за семестр').should('be.visible');
    cy.contains('Пріоритетні дедлайни (Smart Priority Score)').should('be.visible');
    cy.contains('Прогрес по дисциплінах').should('be.visible');
    cy.contains('Розклад на сьогодні').should('be.visible');
  });

  it('запускає, ставить на паузу та скидає таймер Pomodoro', () => {
    cy.get('[data-testid="pomodoro-timer"]').should('have.text', '25:00');
    cy.contains('button', 'Старт').click();
    cy.contains('button', 'Пауза').should('be.visible');

    cy.wait(1200);
    cy.get('[data-testid="pomodoro-timer"]').should('not.have.text', '25:00');

    cy.contains('button', 'Пауза').click();
    cy.contains('button', 'Скинути').click();
    cy.get('[data-testid="pomodoro-timer"]').should('have.text', '25:00');
  });

  it('переходить із дашборду на Kanban-дошку через посилання «Усі завдання →»', () => {
    cy.contains('a', 'Усі завдання →').click();
    cy.url().should('include', '/tasks');
    cy.contains('Дошка завдань та лабораторних робіт').should('be.visible');
  });
});
