# StudyFlow — Студентський веб-простір

**StudyFlow** — односторінковий веб-додаток (React SPA) для організації навчального процесу студентів: розумне планування дедлайнів (*Smart Priority Score*), Kanban-дошка лабораторних робіт, розклад занять, груповий хаб конспектів і таймер фокусування Pomodoro.

## Стек технологій
- **Core:** React 18, Vite 5
- **Стилізація:** CSS Modules + CSS Custom Properties (без сторонніх CSS-фреймворків)
- **Якість коду:** ESLint 9 (Flat Config), Prettier 3
- **Git Hooks:** Husky 9 + lint-staged (автоматичний лінтинг і форматування перед кожним комітом)
- **Тестування:** Cypress 13 (Component / Unit тести + E2E тести)

## Швидкий старт
```bash
npm install
npm run dev
```

## Основні команди
- `npm run dev` — запуск локального сервера розробки (Vite)
- `npm run build` — продакшн-збірка проєкту
- `npm run lint` / `npm run lint:fix` — перевірка та виправлення коду ESLint
- `npm run format` — форматування коду Prettier
- `npm run cy:open` — відкрити інтерфейс Cypress (Component & E2E)
- `npm run test:unit` — запуск компонент-тестів Cypress у headless-режимі
- `npm run test:e2e` — запуск E2E-тестів Cypress у headless-режимі

## Архітектура (`src/`)
Використано гібридну **Feature-Based** структуру:
- `src/app/` — кореневий компонент та провайдери
- `src/pages/` — сторінки маршрутів (`AuthPage`, `DashboardPage`, `KanbanPage`, `GroupHubPage`, `NotFoundPage`)
- `src/layouts/` — спільні оболонки (`MainLayout`, `AuthLayout`)
- `src/features/` — ізольовані бізнес-модулі (`auth`, `dashboard`, `tasks`, `groups`, `pomodoro`)
- `src/components/ui/` — базові UI-примітиви (`Button`, `Badge`, `Card`, `Input`)
- `src/hooks/`, `src/services/`, `src/utils/`, `src/styles/` — спільна інфраструктура

## Дизайн та мокапи
Усі попередні мокапи, UI Kit та фінальні макети сторінок збережено в директорії `docs/design/`.
