import express from 'express';
import cors from 'cors';
import authRoutes from './routes/authRoutes.js';
import taskRoutes from './routes/taskRoutes.js';
import groupRoutes from './routes/groupRoutes.js';
import { readDb } from './data/store.js';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

// Логування вхідних HTTP-запитів
app.use((req, _res, next) => {
  console.log(`[API] ${req.method} ${req.url}`);
  next();
});

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'StudyFlow Express API', timestamp: new Date().toISOString() });
});

app.use('/api/auth', authRoutes);
app.use('/api/tasks', taskRoutes);
app.use('/api/group', groupRoutes);

app.use((_req, res) => {
  res.status(404).json({ message: 'API маршрут не знайдено' });
});

// Ініціалізація JSON-сховища при старті
readDb();

app.listen(PORT, () => {
  console.log(`StudyFlow Express API запущено на http://localhost:${PORT}`);
});
