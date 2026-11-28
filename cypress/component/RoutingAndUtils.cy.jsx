import { MemoryRouter } from 'react-router-dom';
import { AuthContext } from '../../src/context/AuthContext';
import { AppRouter } from '../../src/app/AppRouter';
import {
  calculatePriorityScore,
  getPriorityMeta,
  getSubjectTone,
} from '../../src/utils/priorityScore';

describe('Routing, ProtectedRoute & Priority Utils', () => {
  it('redirects unauthenticated users from /dashboard to /auth', () => {
    cy.mount(
      <AuthContext.Provider
        value={{
          user: null,
          isAuthenticated: false,
          loading: false,
          error: '',
          setError: () => {},
          login: () => {},
          register: () => {},
          loginWithOAuth: () => {},
          logout: () => {},
        }}
      >
        <MemoryRouter initialEntries={['/dashboard']}>
          <AppRouter />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    cy.contains('З поверненням!').should('be.visible');
  });

  it('renders 404 page for unknown route', () => {
    cy.mount(
      <AuthContext.Provider value={{ user: null, isAuthenticated: false }}>
        <MemoryRouter initialEntries={['/non-existent-route']}>
          <AppRouter />
        </MemoryRouter>
      </AuthContext.Provider>
    );

    cy.contains('404').should('be.visible');
  });

  it('correctly calculates Smart Priority Score, meta and subject tones', () => {
    expect(calculatePriorityScore(1, 15)).to.equal(84);
    expect(calculatePriorityScore(0, 20)).to.equal(100);
    expect(calculatePriorityScore(10, 0)).to.equal(0);

    expect(getPriorityMeta(90).tone).to.equal('red');
    expect(getPriorityMeta(75).tone).to.equal('amber');
    expect(getPriorityMeta(55).tone).to.equal('blue');
    expect(getPriorityMeta(30).tone).to.equal('green');

    expect(getSubjectTone('Бази даних')).to.equal('purple');
    expect(getSubjectTone('Невідомий предмет')).to.equal('blue');
  });
});
