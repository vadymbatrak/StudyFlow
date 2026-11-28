import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { AuthProvider } from '../../src/context/AuthContext';
import { AuthPage } from '../../src/pages/AuthPage/AuthPage';

describe('<AuthPage /> and <AuthForm /> Component Tests', () => {
  beforeEach(() => {
    localStorage.clear();
    cy.intercept('POST', '**/api/auth/**', { forceNetworkError: true });
  });

  it('switches between Login and Register tabs and validates short password', () => {
    cy.mount(
      <AuthProvider>
        <MemoryRouter initialEntries={['/auth']}>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/dashboard" element={<div>Дашборд відкрито</div>} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    );

    cy.contains('З поверненням!').should('be.visible');
    cy.contains('button', 'Реєстрація').click();
    cy.contains('Створити акаунт студента').should('be.visible');
    cy.get('#auth-name').should('be.visible');

    cy.contains('button', 'Вхід в акаунт').click();
    cy.get('#auth-password').clear().type('12');
    cy.contains('button', 'Увійти до StudyFlow').click();
    cy.get('[role="alert"]').should('contain.text', 'щонайменше 4 символи');
  });

  it('logs in with valid credentials and navigates to /dashboard', () => {
    cy.mount(
      <AuthProvider>
        <MemoryRouter initialEntries={['/auth']}>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/dashboard" element={<div>Дашборд відкрито</div>} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    );

    cy.contains('button', 'Увійти до StudyFlow').click();
    cy.contains('Дашборд відкрито').should('be.visible');
  });

  it('supports OAuth login buttons', () => {
    cy.mount(
      <AuthProvider>
        <MemoryRouter initialEntries={['/auth']}>
          <Routes>
            <Route path="/auth" element={<AuthPage />} />
            <Route path="/dashboard" element={<div>Дашборд після OAuth</div>} />
          </Routes>
        </MemoryRouter>
      </AuthProvider>
    );

    cy.contains('button', 'Google (УжНУ)').click();
    cy.contains('Дашборд після OAuth').should('be.visible');
  });
});
