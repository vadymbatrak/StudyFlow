# StudyFlow — Студентський веб-простір

**StudyFlow** — односторінковий веб-додаток (React SPA) для організації навчального процесу студентів: розумне планування дедлайнів (*Smart Priority Score*), Kanban-дошка лабораторних робіт, розклад занять, груповий хаб конспектів і таймер фокусування Pomodoro.

## Стек технологій
- **Core:** React 18, Vite 5
- **Маршрутизація:** React Router v6 (`react-router-dom`)
- **Стилізація:** CSS Modules + CSS Custom Properties (без сторонніх CSS-фреймворків)
- **Якість коду:** ESLint 9 (Flat Config), Prettier 3
- **Git Hooks:** Husky 9 + lint-staged
- **Тестування:** Cypress 13 (Component / Unit тести + E2E тести)

## Маршрути застосунку
- `/` — автоматичне перенаправлення на `/dashboard`
- `/auth` (`/auth/login`, `/auth/register`) — сторінка авторизації та реєстрації (`AuthLayout`)
- `/dashboard` — головний дашборд студента (`MainLayout`)
- `/tasks` — Kanban-дошка лабораторних робіт (`MainLayout`)
- `/groups` — груповий хаб конспектів і оголошень (`MainLayout`)
- `*` — сторінка помилки 404 (`NotFoundPage`)

## Швидкий старт
```bash
npm install
npm run dev
```
