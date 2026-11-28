import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthContext } from '../../src/context/AuthContext';
import { AuthLayout } from '../../src/layouts/AuthLayout/AuthLayout';
import { MainLayout } from '../../src/layouts/MainLayout/MainLayout';

describe('Layout Components (AuthLayout & MainLayout)', () => {
  it('renders <AuthLayout /> with brand panel and children', () => {
    cy.mount(
      <AuthLayout>
        <div data-testid="child-form">Форма входу</div>
      </AuthLayout>
    );

    cy.contains('StudyFlow').should('be.visible');
    cy.contains('Smart Priority Score').should('be.visible');
    cy.get('[data-testid="child-form"]').should('contain.text', 'Форма входу');
  });

  it('renders <MainLayout /> with navigation, user profile and logout action', () => {
    const logoutStub = cy.stub().as('logoutStub');
    const mockAuth = {
      user: { name: 'Іван Петренко', group: 'ІПЗ-11', faculty: 'ФІТ • Інженерія ПЗ' },
      isAuthenticated: true,
      logout: logoutStub,
    };

    cy.mount(
      <AuthContext.Provider value={mockAuth}>
        <MemoryRouter initialEntries={['/dashboard']}>
          <Routes>
            <Route element={<MainLayout />}>
              <Route path="/dashboard" element={<div>Контент дашборду</div>} />
              <Route path="/tasks" element={<div>Контент задач</div>} />
              <Route path="/groups" element={<div>Контент групи</div>} />
            </Route>
            <Route path="/auth" element={<div>Сторінка входу</div>} />
          </Routes>
        </MemoryRouter>
      </AuthContext.Provider>
    );

    cy.contains('Іван Петренко').should('be.visible');
    cy.contains('Контент дашборду').should('be.visible');
    cy.contains('a', 'Завдання та лаби').click();
    cy.contains('Контент задач').should('be.visible');

    cy.contains('button', 'Вийти з акаунту').click();
    cy.get('@logoutStub').should('have.been.calledOnce');
    cy.contains('Сторінка входу').should('be.visible');
  });
});
