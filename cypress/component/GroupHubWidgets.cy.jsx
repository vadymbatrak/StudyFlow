import { NotesGrid } from '../../src/features/groups/NotesGrid';
import { ProjectTracker } from '../../src/features/groups/ProjectTracker';
import { AnnouncementsFeed } from '../../src/features/groups/AnnouncementsFeed';

describe('Group Hub Feature Components', () => {
  it('renders <NotesGrid /> with notes list', () => {
    const notes = [
      {
        id: 'n1',
        tag: 'Веб-технології • PDF',
        tone: 'blue',
        title: 'Шпаргалка Cypress',
        author: 'Іван К.',
        rating: '5.0',
        votes: 12,
      },
    ];

    cy.mount(<NotesGrid notes={notes} />);
    cy.contains('База знань та конспектів групи (1)').should('be.visible');
    cy.contains('Шпаргалка Cypress').should('be.visible');
  });

  it('renders <ProjectTracker /> and triggers onCycleStatus on click', () => {
    const onCycle = cy.stub().as('onCycle');
    const projects = [
      { id: 'p1', role: 'Frontend — Студент', status: 'У процесі (80%)', tone: 'blue' },
    ];

    cy.mount(<ProjectTracker projects={projects} onCycleStatus={onCycle} />);
    cy.contains('button', 'У процесі (80%)').click();
    cy.get('@onCycle').should('have.been.calledWith', 'p1');
  });

  it('renders <AnnouncementsFeed /> with announcements', () => {
    const announcements = [
      { id: 'a1', title: 'Захист Лаб №8', text: 'Перевірка code coverage у Cypress.', color: '#ef4444' },
    ];

    cy.mount(<AnnouncementsFeed announcements={announcements} />);
    cy.contains('Захист Лаб №8').should('be.visible');
    cy.contains('Перевірка code coverage у Cypress.').should('be.visible');
  });
});
