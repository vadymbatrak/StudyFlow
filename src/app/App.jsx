import styles from './App.module.css';

function App() {
  return (
    <main className={styles.container}>
      <h1 className={styles.title}>
        Study<span className={styles.accent}>Flow</span>
      </h1>
      <p className={styles.subtitle}>
        Каркас проєкту налаштовано (React + Vite + CSS Modules + ESLint + Prettier + Husky +
        Cypress).
      </p>
    </main>
  );
}

export default App;
