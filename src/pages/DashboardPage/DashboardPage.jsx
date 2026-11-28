import { Button } from '../../components/ui';
import { KpiGrid } from '../../features/dashboard/KpiGrid';
import { PriorityList } from '../../features/dashboard/PriorityList';
import { ProgressCard } from '../../features/dashboard/ProgressCard';
import { ScheduleWidget } from '../../features/dashboard/ScheduleWidget';
import { PomodoroWidget } from '../../features/pomodoro/PomodoroWidget';
import styles from './DashboardPage.module.css';

export function DashboardPage() {
  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div>
          <h1 className={styles.title}>Вітаємо у StudyFlow</h1>
          <p className={styles.subtitle}>
            Семестр 1 • Тиждень 12 • Автоматична пріоритизація активна
          </p>
        </div>
        <div className={styles.actions}>
          <Button variant="primary">+ Нове завдання</Button>
        </div>
      </header>

      <KpiGrid />

      <div className={styles.grid}>
        <div className={styles.col}>
          <PriorityList />
          <ProgressCard />
        </div>
        <div className={styles.col}>
          <ScheduleWidget />
          <PomodoroWidget />
        </div>
      </div>
    </div>
  );
}
