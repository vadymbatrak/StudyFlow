import { Link } from 'react-router-dom';
import { Button } from '../../components/ui';
import styles from './NotFoundPage.module.css';

export function NotFoundPage() {
  return (
    <main className={styles.wrapper}>
      <div className={styles.code}>404</div>
      <h1 className={styles.title}>Сторінку не знайдено</h1>
      <p className={styles.desc}>
        Запитаний маршрут не існує в застосунку StudyFlow. Перевірте URL або поверніться на головний
        дашборд.
      </p>
      <div className={styles.actions}>
        <Link to="/dashboard" className={styles.linkBtn}>
          <Button variant="primary">На головний дашборд</Button>
        </Link>
        <Link to="/auth" className={styles.linkBtn}>
          <Button variant="outline">Сторінка входу</Button>
        </Link>
      </div>
    </main>
  );
}
