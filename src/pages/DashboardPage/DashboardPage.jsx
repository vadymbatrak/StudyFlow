import { Link } from 'react-router-dom';
import { Button } from '../../components/ui';
import { KpiGrid } from '../../features/dashboard/KpiGrid';
import { PriorityList } from '../../features/dashboard/PriorityList';
import { ProgressCard } from '../../features/dashboard/ProgressCard';
import { ScheduleWidget } from '../../features/dashboard/ScheduleWidget';
import { PomodoroWidget } from '../../features/pomodoro/PomodoroWidget';
import { useAuth, useTasks } from '../../hooks';
import styles from './DashboardPage.module.css';

export function DashboardPage() {
  const { user } = useAuth();
  const { tasks, stats } = useTasks();

  const topTask = tasks.find((t) => t.status === 'in_progress') || tasks[0];

  return (
    <div className={styles.page}>
      <header className={styles.topbar}>
        <div>
          <h1 className={styles.title}>Вітаємо, {user?.name || 'Студент'}!</h1>
          <p className={styles.subtitle}>
            Група {user?.group || 'ІПЗ-11'} • Автоматична пріоритизація Smart Priority Score активна
          </p>
        </div>
        <div className={styles.actions}>
          <Link to="/tasks" style={{ textDecoration: 'none' }}>
            <Button variant="primary">+ Нове завдання</Button>
          </Link>
        </div>
      </header>

      <KpiGrid stats={stats} />

      <div className={styles.grid}>
        <div className={styles.col}>
          <PriorityList tasks={tasks} />
          <ProgressCard />
        </div>
        <div className={styles.col}>
          <ScheduleWidget />
          <PomodoroWidget activeTaskTitle={topTask?.title} />
        </div>
      </div>
    </div>
  );
}
