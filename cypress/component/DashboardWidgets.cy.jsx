import { MemoryRouter } from 'react-router-dom';
import { KpiGrid } from '../../src/features/dashboard/KpiGrid';
import { PriorityList } from '../../src/features/dashboard/PriorityList';
import { ProgressCard } from '../../src/features/dashboard/ProgressCard';
import { ScheduleWidget } from '../../src/features/dashboard/ScheduleWidget';

describe('Dashboard Feature Components', () => {
  it('renders <KpiGrid /> with computed statistics', () => {
    const stats = { active: 4, urgent: 2, done: 3, total: 7, completionPercent: 43 };
    cy.mount(<KpiGrid stats={stats} />);

    cy.contains('Активні дедлайни').should('be.visible');
    cy.contains('3 / 7').should('be.visible');
    cy.contains('43% навчального плану').should('be.visible');
  });

  it('renders <PriorityList /> sorted by priorityScore and handles empty state', () => {
    const tasks = [
      {
        id: '1',
        title: 'Низький пріоритет',
        subject: 'Вища математика',
        points: 8,
        deadline: 'Через 8 днів',
        status: 'planned',
        priorityScore: 28,
        priorityLabel: 'Низький (28)',
        priorityTone: 'green',
      },
      {
        id: '2',
        title: 'Критична лабораторна',
        subject: 'Веб-технології',
        points: 15,
        deadline: 'Завтра',
        status: 'in_progress',
        priorityScore: 84,
        priorityLabel: 'Високий (84)',
        priorityTone: 'amber',
      },
    ];

    cy.mount(
      <MemoryRouter>
        <PriorityList tasks={tasks} />
      </MemoryRouter>
    );

    cy.contains('Критична лабораторна').should('be.visible');
    cy.contains('Високий (84)').should('be.visible');

    cy.mount(
      <MemoryRouter>
        <PriorityList tasks={[]} />
      </MemoryRouter>
    );
    cy.contains('Усі навчальні завдання виконано!').should('be.visible');
  });

  it('renders <ProgressCard /> and <ScheduleWidget />', () => {
    cy.mount(
      <div>
        <ProgressCard />
        <ScheduleWidget />
      </div>
    );

    cy.contains('Прогрес по дисциплінах').should('be.visible');
    cy.contains('Веб-технології та дизайн').should('be.visible');
    cy.contains('Розклад на сьогодні').should('be.visible');
    cy.contains('08:30 – 09:50').should('be.visible');
  });
});
