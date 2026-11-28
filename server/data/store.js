import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { hashPassword } from '../utils/token.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DB_PATH = path.join(__dirname, 'db.json');

function createSeedData() {
  return {
    users: [
      {
        id: 'u-demo-1',
        name: 'Студент І курсу',
        email: 'student.ipz@student.uzhnu.edu.ua',
        passwordHash: hashPassword('123456'),
        group: 'ІПЗ-11',
        faculty: 'ФІТ • Інженерія ПЗ',
      },
    ],
    tasks: [
      {
        id: 't1',
        subject: 'Веб-технології',
        title: 'Лаб №7: Бекенд частина на Node.js + Express',
        description: 'Реалізувати REST API для авторизації, завдань та групового хабу.',
        daysLeft: 1,
        deadline: 'Завтра, 23:59',
        points: 10,
        status: 'in_progress',
      },
      {
        id: 't2',
        subject: 'Програмування (C)',
        title: 'Лаб №4: Потокова обробка файлів',
        description: 'Реалізувати посимвольне читання та підрахунок слів без string.h.',
        daysLeft: 3,
        deadline: 'Через 3 дні',
        points: 15,
        status: 'in_progress',
      },
      {
        id: 't3',
        subject: 'Бази даних',
        title: 'Лаб №3: Нормалізація таблиць (3NF) та DDL',
        description: "Побудувати схему зв'язків та SQL-запити створення в PostgreSQL.",
        daysLeft: 5,
        deadline: 'Через 5 днів',
        points: 12,
        status: 'planned',
      },
      {
        id: 't4',
        subject: 'Вища математика',
        title: 'РГР №2: Системи лінійних рівнянь та матриці',
        description: "Розв'язати 6 завдань методом Гауса та знайти ранг матриці.",
        daysLeft: 8,
        deadline: 'Через 8 днів',
        points: 8,
        status: 'planned',
      },
      {
        id: 't5',
        subject: 'Веб-технології',
        title: 'Лаб №6: Бізнес-логіка та кастомні хуки React',
        description: 'Створено useAuth, useTasks, useGroupHub та usePomodoro.',
        daysLeft: 0,
        deadline: 'На перевірці',
        points: 10,
        status: 'review',
      },
      {
        id: 't6',
        subject: 'Веб-технології',
        title: 'Лаб №5: Маршрутизація React Router v6',
        description: 'Налаштовано вкладені маршрути, NavLink та 404.',
        daysLeft: 0,
        deadline: 'Зараховано',
        points: 10,
        status: 'done',
      },
    ],
    notes: [
      {
        id: 'n1',
        tag: 'Веб-технології • PDF',
        tone: 'blue',
        title: 'Шпаргалка з Express.js, Middleware та REST API',
        author: 'Олександр К.',
        rating: '4.9',
        votes: 24,
      },
      {
        id: 'n2',
        tag: 'Програмування C • MD',
        tone: 'amber',
        title: 'Вказівники, malloc/free та робота з файлами',
        author: 'Марія В.',
        rating: '4.8',
        votes: 19,
      },
      {
        id: 'n3',
        tag: 'Бази даних • SQL',
        tone: 'purple',
        title: 'Приклади JOIN-запитів та індексів у PostgreSQL',
        author: 'Дмитро С.',
        rating: '4.7',
        votes: 15,
      },
      {
        id: 'n4',
        tag: 'Вища математика • PDF',
        tone: 'green',
        title: 'Повний конспект лекцій: Модуль 2 (Матриці)',
        author: 'Анна Т.',
        rating: '5.0',
        votes: 25,
      },
    ],
    projects: [
      { id: 'p1', role: 'UI/UX Мокапи та Дизайн-система — Марія В.', status: 'Готово', tone: 'green' },
      {
        id: 'p2',
        role: 'Frontend бізнес-логіка (React) — Студент І курсу',
        status: 'Готово',
        tone: 'green',
      },
      {
        id: 'p3',
        role: 'Node.js / Express REST API — Студент І курсу',
        status: 'У процесі (90%)',
        tone: 'blue',
      },
    ],
    announcements: [
      {
        id: 'a1',
        title: 'Захист Лабораторної №7 (Node.js + Express API)',
        text: 'Власний Express-сервер оцінюється в максимальні 10 балів. Перевірте CORS та JWT-авторизацію.',
        color: '#ef4444',
      },
      {
        id: 'a2',
        title: 'Оновлена методичка з Баз даних',
        text: 'Додано шаблон оформлення ER-діаграм та приклади DDL-скриптів у розділ «База знань».',
        color: '#2563eb',
      },
      {
        id: 'a3',
        title: 'Підготовка до тестування в Cypress (Лаб №8–9)',
        text: 'Наступного тижня пишемо компонент-тести з code coverage та E2E-тести.',
        color: '#10b981',
      },
    ],
  };
}

export function readDb() {
  if (!fs.existsSync(DB_PATH)) {
    const seed = createSeedData();
    writeDb(seed);
    return seed;
  }
  const raw = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(raw);
}

export function writeDb(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2), 'utf8');
}
