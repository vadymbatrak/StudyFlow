# StudyFlow — Full-Stack студентський веб-простір

**StudyFlow** — повноцінний веб-додаток (React SPA + Node.js/Express REST API) для організації навчального процесу студентів.

## Стек технологій
- **Frontend:** React 18, Vite 5, React Router v6, CSS Modules
- **Backend (Лаб №7):** Node.js, Express 4, CORS, JWT (HS256 через `node:crypto`), хешування паролів (`scrypt`), файлове JSON-сховище (`server/data/db.json`)
- **Якість коду та тести:** ESLint 9, Prettier 3, Husky 9, Cypress 13

## Запуск Frontend + Backend
```bash
npm install
npm run dev:full
```
Або окремо у двох терміналах:
```bash
npm run server   # Express API на http://localhost:3001
npm run dev      # React UI на http://localhost:5173
```

## Демо-доступ
- **Email:** `student.ipz@student.uzhnu.edu.ua`
- **Пароль:** `123456`

## REST API Ендпоінти (`/api`)
- `GET /api/health` — перевірка стану сервера
- `POST /api/auth/register` — реєстрація нового студента (хешування пароля + видача JWT)
- `POST /api/auth/login` — авторизація студента
- `GET /api/auth/me` — отримання профілю поточного користувача *(Bearer Token)*
- `GET /api/tasks`, `POST /api/tasks`, `PATCH /api/tasks/:id`, `DELETE /api/tasks/:id` — CRUD лабораторних робіт *(Bearer Token)*
- `GET /api/group`, `POST /api/group/notes`, `PATCH /api/group/projects/:id` — дані групового хабу *(Bearer Token)*
