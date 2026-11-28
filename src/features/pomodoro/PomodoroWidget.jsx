import { Button } from '../../components/ui';
import { usePomodoro } from '../../hooks';
import styles from './PomodoroWidget.module.css';

export function PomodoroWidget({ activeTaskTitle = 'Лабораторна №6 — Бізнес-логіка React' }) {
  const { formattedTime, isRunning, completedSessions, toggle, reset } = usePomodoro();

  return (
    <section className={styles.box}>
      <div>
        <div className={styles.label}>
          Активна фокус-сесія (Pomodoro • Сесій сьогодні: {completedSessions})
        </div>
        <div className={styles.timer} data-testid="pomodoro-timer">
          {formattedTime}
        </div>
        <div className={styles.task}>Задача: {activeTaskTitle}</div>
      </div>
      <div style={{ display: 'flex', gap: '8px' }}>
        <Button variant="accent" onClick={toggle}>
          {isRunning ? 'Пауза' : 'Старт'}
        </Button>
        <Button variant="outline" onClick={reset}>
          Скинути
        </Button>
      </div>
    </section>
  );
}
