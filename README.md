# StudyFlow — Full-Stack студентський веб-простір

**StudyFlow** — повноцінний веб-додаток (React SPA + Node.js/Express REST API) для організації навчального процесу студентів із повним покриттям компонентними (Unit) та наскрізними (E2E) тестами Cypress.

## Стек технологій
- **Frontend:** React 18, Vite 5, React Router v6, CSS Modules
- **Backend:** Node.js, Express 4, CORS, JWT (HS256 через `node:crypto`), `scrypt`, JSON-сховище (`server/data/db.json`)
- **Якість коду та тестування:** ESLint 9, Prettier 3, Husky 9, Cypress 13 (Component + E2E), `vite-plugin-istanbul`, `@cypress/code-coverage`, `nyc`

## Запуск застосунку (Frontend + Backend)
```bash
npm install
npm run dev:full
```

## Запуск тестів
- **Компонент-тести + Code Coverage (Лаб №8):**
  ```bash
  npm run test:coverage
  ```
- **E2E-тести (Лаб №9)** *(у першому терміналі запустіть `npm run dev:full`, у другому виконайте)*:
  ```bash
  npm run test:e2e
  ```
- **Інтерактивний режим Cypress:**
  ```bash
  npm run cy:open
  ```

## Демо-доступ
- **Email:** `student.ipz@student.uzhnu.edu.ua`
- **Пароль:** `123456`
