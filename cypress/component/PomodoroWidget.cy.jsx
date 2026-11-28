import { PomodoroWidget } from '../../src/features/pomodoro/PomodoroWidget';

describe('<PomodoroWidget /> Component Tests', () => {
  it('starts, ticks down, pauses and resets the timer', () => {
    cy.clock();
    cy.mount(<PomodoroWidget activeTaskTitle="Лаб №8: Компонент-тести Cypress" />);

    cy.get('[data-testid="pomodoro-timer"]').should('have.text', '25:00');
    cy.contains('Лаб №8: Компонент-тести Cypress').should('be.visible');

    cy.contains('button', 'Старт').click();
    cy.contains('button', 'Пауза').should('be.visible');

    cy.tick(2000);
    cy.get('[data-testid="pomodoro-timer"]').should('have.text', '24:58');

    cy.contains('button', 'Пауза').click();
    cy.contains('button', 'Старт').should('be.visible');

    cy.contains('button', 'Скинути').click();
    cy.get('[data-testid="pomodoro-timer"]').should('have.text', '25:00');
  });
});
