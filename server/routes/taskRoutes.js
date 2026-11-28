import { Router } from 'express';
import { readDb, writeDb } from '../data/store.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', (_req, res) => {
  const db = readDb();
  res.json(db.tasks);
});

router.post('/', (req, res) => {
  const { title, subject = 'Веб-технології', description = '', daysLeft = 3, points = 10 } =
    req.body || {};

  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'Назва завдання є обов’язковою' });
  }

  const db = readDb();
  const days = Number(daysLeft);
  const newTask = {
    id: `t-${Date.now()}`,
    subject,
    title: title.trim(),
    description: description.trim() || 'Навчальна робота',
    daysLeft: days,
    deadline: days <= 1 ? 'Завтра, 23:59' : `Через ${days} дн.`,
    points: Number(points),
    status: 'planned',
  };

  db.tasks.unshift(newTask);
  writeDb(db);
  return res.status(201).json(newTask);
});

router.patch('/:id', (req, res) => {
  const { id } = req.params;
  const { status, title, points, daysLeft } = req.body || {};
  const db = readDb();
  const idx = db.tasks.findIndex((t) => t.id === id);

  if (idx === -1) {
    return res.status(404).json({ message: 'Завдання не знайдено' });
  }

  db.tasks[idx] = {
    ...db.tasks[idx],
    ...(status !== undefined ? { status } : {}),
    ...(title !== undefined ? { title } : {}),
    ...(points !== undefined ? { points: Number(points) } : {}),
    ...(daysLeft !== undefined ? { daysLeft: Number(daysLeft) } : {}),
  };

  writeDb(db);
  return res.json(db.tasks[idx]);
});

router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const db = readDb();
  const initialLen = db.tasks.length;
  db.tasks = db.tasks.filter((t) => t.id !== id);

  if (db.tasks.length === initialLen) {
    return res.status(404).json({ message: 'Завдання не знайдено' });
  }

  writeDb(db);
  return res.json({ deleted: true, id });
});

export default router;
