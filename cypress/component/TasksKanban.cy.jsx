import { SubjectFilterBar } from '../../src/features/tasks/SubjectFilterBar';
import { TaskCard } from '../../src/features/tasks/TaskCard';
import { KanbanColumn } from '../../src/features/tasks/KanbanColumn';

describe('Tasks / Kanban Feature Components', () => {
  it('renders <SubjectFilterBar /> and calls onSelect', () => {
    const onSelect = cy.stub().as('onSelect');
    cy.mount(
      <SubjectFilterBar selected="Усі предмети" onSelect={onSelect} totalCount={6} />
    );

    cy.contains('button', 'Усі предмети (6)').should('be.visible');
    cy.contains('button', 'Бази даних').click();
    cy.get('@onSelect').should('have.been.calledWith', 'Бази даних');
  });

  it('renders <TaskCard /> and triggers move and delete callbacks', () => {
    const onMove = cy.stub().as('onMove');
    const onDelete = cy.stub().as('onDelete');

    cy.mount(
      <TaskCard
        id="t-1"
        subject="Веб-технології"
        tone="blue"
        title="Лаб №8: Cypress"
        description="Компонентне тестування"
        deadline="Завтра"
        points={10}
        status="in_progress"
        priorityScore={84}
        onMove={onMove}
        onDelete={onDelete}
      />
    );

    cy.contains('Score: 84').should('be.visible');
    cy.get('button[title="Попередній статус"]').click();
    cy.get('@onMove').should('have.been.calledWith', 't-1', 'planned');

    cy.get('button[title="Наступний статус"]').click();
    cy.get('@onMove').should('have.been.calledWith', 't-1', 'review');

    cy.get('button[title="Видалити задачу"]').click();
    cy.get('@onDelete').should('have.been.calledWith', 't-1');
  });

  it('renders <KanbanColumn /> with task counter and cards', () => {
    const tasks = [
      {
        id: 't-10',
        subject: 'Бази даних',
        tone: 'purple',
        title: 'ER-модель',
        description: 'PostgreSQL DDL',
        deadline: 'Через 5 днів',
        points: 12,
        status: 'planned',
        priorityScore: 54,
      },
    ];

    cy.mount(
      <KanbanColumn
        title="Заплановано"
        tasks={tasks}
        onMove={cy.stub()}
        onDelete={cy.stub()}
      />
    );

    cy.contains('Заплановано').should('be.visible');
    cy.contains('1').should('be.visible');
    cy.get('[data-testid="task-card"]').should('have.length', 1);
  });
});
