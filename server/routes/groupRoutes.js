import { Router } from 'express';
import { readDb, writeDb } from '../data/store.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

router.use(requireAuth);

router.get('/', (_req, res) => {
  const db = readDb();
  res.json({
    notes: db.notes,
    projects: db.projects,
    announcements: db.announcements,
  });
});

router.post('/notes', (req, res) => {
  const { title, tag = 'Веб-технології • PDF', tone = 'blue', author = 'Студент' } = req.body || {};
  if (!title || !title.trim()) {
    return res.status(400).json({ message: 'Назва конспекту є обов’язковою' });
  }

  const db = readDb();
  const newNote = {
    id: `n-${Date.now()}`,
    tag,
    tone,
    title: title.trim(),
    author,
    rating: '5.0',
    votes: 1,
  };

  db.notes.unshift(newNote);
  writeDb(db);
  return res.status(201).json(newNote);
});

router.patch('/projects/:id', (req, res) => {
  const { id } = req.params;
  const { status, tone } = req.body || {};
  const db = readDb();
  const idx = db.projects.findIndex((p) => p.id === id);

  if (idx === -1) {
    return res.status(404).json({ message: 'Етап проєкту не знайдено' });
  }

  db.projects[idx] = {
    ...db.projects[idx],
    ...(status !== undefined ? { status } : {}),
    ...(tone !== undefined ? { tone } : {}),
  };

  writeDb(db);
  return res.json(db.projects[idx]);
});

export default router;
