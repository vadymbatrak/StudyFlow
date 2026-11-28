describe('E2E: Авторизація, реєстрація та захист маршрутів', () => {
  beforeEach(() => {
    cy.clearLocalStorage();
  });

  it('перенаправляє неавторизованого користувача з / та /dashboard на /auth', () => {
    cy.visit('/');
    cy.url().should('include', '/auth');
    cy.contains('З поверненням!').should('be.visible');

    cy.visit('/tasks');
    cy.url().should('include', '/auth');
  });

  it('відображає помилку валідації при короткому паролі', () => {
    cy.visit('/auth');
    cy.get('#auth-password').clear().type('12');
    cy.contains('button', 'Увійти до StudyFlow').click();
    cy.get('[role="alert"]').should('be.visible').and('contain.text', 'щонайменше 4 символи');
  });

  it('виконує реєстрацію нового студента, показує його профіль та дозволяє вийти', () => {
    const uniqueEmail = `e2e.student.${Date.now()}@student.uzhnu.edu.ua`;

    cy.visit('/auth');
    cy.contains('button', 'Реєстрація').click();
    cy.contains('Створити акаунт студента').should('be.visible');

    cy.get('#auth-name').clear().type('Максим Тестенко');
    cy.get('#auth-group').clear().type('ІПЗ-12');
    cy.get('#auth-email').clear().type(uniqueEmail);
    cy.get('#auth-password').clear().type('pass1234');
    cy.contains('button', 'Зареєструватися').click();

    cy.url().should('include', '/dashboard');
    cy.contains('Вітаємо, Максим Тестенко!').should('be.visible');
    cy.contains('ІПЗ-12').should('be.visible');

    cy.contains('button', 'Вийти з акаунту').click();
    cy.url().should('include', '/auth');
  });

  it('виконує вхід під демо-акаунтом на головний дашборд', () => {
    cy.loginAsDemo();
    cy.contains('Пріоритетні дедлайни').should('be.visible');
  });
});
