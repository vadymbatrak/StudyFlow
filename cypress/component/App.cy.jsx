import App from '../../src/app/App';

describe('<App /> Root Component Test', () => {
  beforeEach(() => {
    localStorage.clear();
    window.history.pushState({}, '', '/');
  });

  it('mounts root <App /> and renders StudyFlow auth screen when unauthenticated', () => {
    cy.mount(<App />);
    cy.contains('StudyFlow').should('be.visible');
    cy.contains('Увійти до StudyFlow').should('be.visible');
  });
});
