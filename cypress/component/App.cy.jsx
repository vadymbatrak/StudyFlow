import App from '../../src/app/App';

describe('<App /> Component Test', () => {
  it('renders StudyFlow heading', () => {
    cy.mount(<App />);
    cy.contains('StudyFlow').should('be.visible');
  });
});
