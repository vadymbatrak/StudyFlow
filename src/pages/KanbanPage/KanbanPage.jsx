import { Button } from '../../components/ui';
import { SubjectFilterBar } from '../../features/tasks/SubjectFilterBar';
import { KanbanColumn } from '../../features/tasks/KanbanColumn';
import styles from './KanbanPage.module.css';

const COLUMNS = [
  {
    title: 'Заплановано',
    tasks: [
      {
        subject: 'Бази даних',
        tone: 'purple',
        title: 'Лаб №3: Нормалізація таблиць (3NF)',
        description: "Побудувати схему зв'язків та SQL-запити створення.",
        deadline: 'До 02.12',
        points: '12 балів',
      },
      {
        subject: 'Вища математика',
        tone: 'green',
        title: 'РГР №2: Системи лінійних рівнянь',
        description: "Розв'язати 6 завдань методом Гауса та Крамера.",
        deadline: 'До 05.12',
        points: '10 балів',
      },
    ],
  },
  {
    title: 'У роботі',
    tasks: [
      {
        subject: 'Веб-технології',
        tone: 'blue',
        title: 'Лаб №4: Базова верстка React (CSS Modules)',
        description: 'Реалізувати 3 сторінки + авторизацію без CSS-фреймворків.',
        deadline: 'Завтра',
        points: '10 балів',
      },
      {
        subject: 'Програмування (C)',
        tone: 'amber',
        title: 'Лаб №4: Потокова обробка файлів',
        description: 'Реалізувати посимвольне читання та підрахунок слів.',
        deadline: 'До 28.11',
        points: '15 балів',
      },
    ],
  },
  {
    title: 'На перевірці',
    tasks: [
      {
        subject: 'Веб-технології',
        tone: 'blue',
        title: 'Лаб №3: Каркас (структура) проєкту',
        description: 'Pull Request відкрито на GitHub із налаштованим Cypress та Husky.',
        deadline: 'Здано 27.11',
        points: '10 балів',
      },
    ],
  },
  {
    title: 'Здано',
    tasks: [
      {
        subject: 'Зараховано • 10/10',
        tone: 'green',
        title: 'Лаб №1: Мокапи веб-додатку',
        description: 'Створено концепцію StudyFlow та 4 цифрові мокапи.',
        deadline: 'Веб-технології',
        points: '100%',
      },
      {
        subject: 'Зараховано • 10/10',
        tone: 'green',
        title: 'Лаб №2: Дизайн та UI Kit',
        description: 'Спроєктовано дизайн-систему та сторінку авторизації.',
        deadline: 'Веб-технології',
        points: '100%',
      },
    ],
  },
];

export function KanbanPage() {
  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div>
          <h1 className={styles.title}>Дошка завдань та лабораторних робіт</h1>
          <p className={styles.subtitle}>
            Kanban-управління дедлайнами з прив&apos;язкою до балів курсу
          </p>
        </div>
        <div className={styles.actions}>
          <Button variant="outline">Вигляд: Kanban</Button>
          <Button variant="primary">+ Додати роботу</Button>
        </div>
      </header>

      <SubjectFilterBar />

      <div className={styles.board}>
        {COLUMNS.map((col) => (
          <KanbanColumn key={col.title} title={col.title} tasks={col.tasks} />
        ))}
      </div>
    </div>
  );
}
