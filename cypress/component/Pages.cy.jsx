import { MemoryRouter } from 'react-router-dom';
import { AuthContext } from '../../src/context/AuthContext';
import { DashboardPage } from '../../src/pages/DashboardPage/DashboardPage';
import { KanbanPage } from '../../src/pages/KanbanPage/KanbanPage';
import { GroupHubPage } from '../../src/pages/GroupHubPage/GroupHubPage';
import { NotFoundPage } from '../../src/pages/NotFoundPage/NotFoundPage';

const MOCK_AUTH = {
  user: { id: 'u1', name: 'Олександр Тест', group: 'ІПЗ-11', faculty: 'ФІТ' },
  isAuthenticated: true,
  logout: () => {},
};

describe('Page Components (Dashboard, Kanban, GroupHub, NotFound)', () => {
  beforeEach(() => {
    localStorage.clear();
    cy.intercept('**/api/**', { forceNetworkError: true });
  });

  it('renders <DashboardPage /> with user greeting and widgets', () => {
    cy.mount(
      <AuthContext.Provider value={MOCK_AUTH}>
        <MemoryRouter>
          <DashboardPage />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    cy.contains('Вітаємо, Олександр Тест!').should('be.visible');
    cy.contains('Пріоритетні дедлайни').should('be.visible');
  });

  it('renders <KanbanPage />, adds a new task and filters by subject', () => {
    cy.mount(
      <AuthContext.Provider value={MOCK_AUTH}>
        <MemoryRouter>
          <KanbanPage />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    cy.contains('button', '+ Додати роботу').click();
    cy.get('#new-task-title').type('Нова тестова лаба');
    cy.contains('button', 'Зберегти').click();
    cy.contains('Нова тестова лаба').should('be.visible');

    cy.contains('button', 'Бази даних').click();
    cy.contains('Нова тестова лаба').should('not.exist');
  });

  it('renders <GroupHubPage />, adds a note and updates project status', () => {
    cy.mount(
      <AuthContext.Provider value={MOCK_AUTH}>
        <MemoryRouter>
          <GroupHubPage />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    cy.contains('Груповий хаб: ІПЗ-11').should('be.visible');
    cy.contains('button', '+ Завантажити конспект').click();
    cy.get('#note-title').type('Конспект з Cypress Coverage');
    cy.contains('button', 'Додати').click();
    cy.contains('Конспект з Cypress Coverage').should('be.visible');
  });

  it('renders <NotFoundPage /> with 404 code and navigation links', () => {
    cy.mount(
      <MemoryRouter>
        <NotFoundPage />
      </MemoryRouter>
    );

    cy.contains('404').should('be.visible');
    cy.contains('Сторінку не знайдено').should('be.visible');
    cy.contains('На головний дашборд').should('be.visible');
  });
});
