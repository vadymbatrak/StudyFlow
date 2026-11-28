import { Badge, Button, Card, Input } from '../../src/components/ui';

describe('UI Kit Components (Button, Badge, Card, Input)', () => {
  it('renders <Button /> variants and handles click', () => {
    const onClick = cy.stub().as('btnClick');
    cy.mount(
      <div>
        <Button variant="primary" onClick={onClick}>
          Зберегти
        </Button>
        <Button variant="outline" fullWidth>
          Скасувати
        </Button>
        <Button variant="accent">Старт</Button>
      </div>
    );

    cy.contains('button', 'Зберегти').click();
    cy.get('@btnClick').should('have.been.calledOnce');
    cy.contains('button', 'Скасувати').should('be.visible');
    cy.contains('button', 'Старт').should('be.visible');
  });

  it('renders <Badge /> with different tones', () => {
    cy.mount(
      <div>
        <Badge tone="red">Критичний</Badge>
        <Badge tone="amber">Високий</Badge>
        <Badge tone="blue">Середній</Badge>
        <Badge tone="green">Здано</Badge>
        <Badge tone="purple">Бази даних</Badge>
      </div>
    );

    cy.contains('Критичний').should('be.visible');
    cy.contains('Здано').should('be.visible');
    cy.contains('Бази даних').should('be.visible');
  });

  it('renders <Card /> with children and custom className', () => {
    cy.mount(
      <Card className="custom-card">
        <h3>Заголовок картки</h3>
        <p>Вміст картки</p>
      </Card>
    );

    cy.get('section.custom-card').should('exist');
    cy.contains('Заголовок картки').should('be.visible');
  });

  it('renders <Input /> with label, controlled value and error message', () => {
    const onChange = cy.stub().as('inputChange');
    cy.mount(
      <Input
        id="email-input"
        type="email"
        label="Електронна пошта"
        placeholder="student@uzhnu.edu.ua"
        value="bad-email"
        onChange={onChange}
        error="Невірний формат пошти"
      />
    );

    cy.contains('label', 'Електронна пошта').should('have.attr', 'for', 'email-input');
    cy.get('#email-input').should('have.value', 'bad-email').type('a');
    cy.get('@inputChange').should('have.been.called');
    cy.contains('Невірний формат пошти').should('be.visible');
  });
});
