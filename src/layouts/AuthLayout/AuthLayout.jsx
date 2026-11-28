import styles from './AuthLayout.module.css';

export function AuthLayout({ children }) {
  return (
    <div className={styles.wrapper}>
      <aside className={styles.brandPanel}>
        <div>
          <div className={styles.logo}>
            Study<span className={styles.logoAccent}>Flow</span>
          </div>
          <h1 className={styles.heroTitle}>
            Навчання під контролем — без хаосу та пропущених дедлайнів
          </h1>
          <p className={styles.heroText}>
            Єдиний веб-простір для студентів: розумна пріоритизація лабораторних робіт, розклад
            занять, база конспектів групи та режим фокусування Pomodoro.
          </p>
          <div className={styles.features}>
            <div className={styles.featureCard}>
              <div className={styles.featureTitle}>Smart Priority Score</div>
              <p className={styles.featureDesc}>
                Автоматичний розрахунок пріоритету кожного завдання за датою здачі та вагою в балах.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureTitle}>Груповий хаб без спаму</div>
              <p className={styles.featureDesc}>
                Конспекти, методички та дедлайни вашої академічної групи у структурованому вигляді.
              </p>
            </div>
            <div className={styles.featureCard}>
              <div className={styles.featureTitle}>Побудовано на React</div>
              <p className={styles.featureDesc}>
                Швидкий односторінковий інтерфейс (SPA) із чистими CSS Modules та адаптивністю.
              </p>
            </div>
          </div>
        </div>
        <footer className={styles.footer}>
          © 2026 StudyFlow • Факультет інформаційних технологій
        </footer>
      </aside>

      <main className={styles.formPanel}>{children}</main>
    </div>
  );
}
