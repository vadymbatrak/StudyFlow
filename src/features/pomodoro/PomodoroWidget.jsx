import { Button } from '../../components/ui';
import styles from './PomodoroWidget.module.css';

export function PomodoroWidget() {
  return (
    <section className={styles.box}>
      <div>
        <div className={styles.label}>Активна фокус-сесія (Pomodoro)</div>
        <div className={styles.timer}>25:00</div>
        <div className={styles.task}>Задача: Лабораторна №4 — Базова верстка</div>
      </div>
      <Button variant="accent">Старт</Button>
    </section>
  );
}
