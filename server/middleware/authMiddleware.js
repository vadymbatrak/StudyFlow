import { verifyToken } from '../utils/token.js';

export function requireAuth(req, res, next) {
  const authHeader = req.headers.authorization || '';
  if (!authHeader.startsWith('Bearer ')) {
    return res.status(401).json({ message: 'Необхідна авторизація (відсутній Bearer токен)' });
  }

  const token = authHeader.slice(7);
  const payload = verifyToken(token);
  if (!payload) {
    return res.status(401).json({ message: 'Недійсний або прострочений токен доступу' });
  }

  req.user = payload;
  return next();
}
