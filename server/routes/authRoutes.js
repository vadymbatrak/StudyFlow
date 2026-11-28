import { Router } from 'express';
import { readDb, writeDb } from '../data/store.js';
import { hashPassword, signToken, verifyPassword } from '../utils/token.js';
import { requireAuth } from '../middleware/authMiddleware.js';

const router = Router();

function toPublicUser(user) {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    group: user.group,
    faculty: user.faculty,
  };
}

router.post('/register', (req, res) => {
  const { name, email, password, group = 'ІПЗ-11' } = req.body || {};

  if (!name || !email || !password || password.length < 4) {
    return res
      .status(400)
      .json({ message: 'Заповніть ім’я, коректний email та пароль (мін. 4 символи)' });
  }

  const db = readDb();
  const normalizedEmail = email.trim().toLowerCase();
  const exists = db.users.some((u) => u.email.toLowerCase() === normalizedEmail);
  if (exists) {
    return res.status(409).json({ message: 'Користувач із такою поштою вже зареєстрований' });
  }

  const newUser = {
    id: `u-${Date.now()}`,
    name: name.trim(),
    email: normalizedEmail,
    passwordHash: hashPassword(password),
    group: group.trim() || 'ІПЗ-11',
    faculty: 'ФІТ • Інженерія ПЗ',
  };

  db.users.push(newUser);
  writeDb(db);

  const publicUser = toPublicUser(newUser);
  const token = signToken(publicUser);
  return res.status(201).json({ token, user: publicUser });
});

router.post('/login', (req, res) => {
  const { email, password } = req.body || {};
  if (!email || !password) {
    return res.status(400).json({ message: 'Введіть електронну пошту та пароль' });
  }

  const db = readDb();
  const normalizedEmail = email.trim().toLowerCase();
  const user = db.users.find((u) => u.email.toLowerCase() === normalizedEmail);

  if (!user || !verifyPassword(password, user.passwordHash)) {
    return res.status(401).json({ message: 'Невірна електронна пошта або пароль' });
  }

  const publicUser = toPublicUser(user);
  const token = signToken(publicUser);
  return res.json({ token, user: publicUser });
});

router.get('/me', requireAuth, (req, res) => {
  const db = readDb();
  const user = db.users.find((u) => u.id === req.user.id);
  if (!user) {
    return res.status(404).json({ message: 'Користувача не знайдено' });
  }
  return res.json({ user: toPublicUser(user) });
});

export default router;
