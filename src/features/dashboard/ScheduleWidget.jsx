import { Card } from '../../components/ui';
import styles from './DashboardWidgets.module.css';

const CLASSES = [
  { time: '08:30 – 09:50', title: 'Веб-технології (Лекція)', room: 'Ауд. 304 • Google Meet', color: '#2563eb' },
  { time: '10:10 – 11:30', title: 'Програмування (Лабораторна)', room: 'Клас 212 • Підгрупа А', color: '#10b981' },
  { time: '11:50 – 13:10', title: 'Бази даних (Практика)', room: 'Ауд. 408 • Захист ER-моделі', color: '#8b5cf6' },
  { time: '13:30 – 14:50', title: 'Англійська для ІТ', room: 'Онлайн • Zoom', color: '#f59e0b' },
];

export function ScheduleWidget() {
  return (
    <Card>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Розклад на сьогодні</h2>
        <span className={styles.sectionLink}>Повний тиждень →</span>
      </div>
      <div className={styles.list}>
        {CLASSES.map((item) => (
          <div
            key={item.time}
            className={styles.scheduleItem}
            style={{ borderLeftColor: item.color }}
          >
            <div className={styles.scheduleTime}>{item.time}</div>
            <div className={styles.scheduleTitle}>{item.title}</div>
            <div className={styles.scheduleRoom}>{item.room}</div>
          </div>
        ))}
      </div>
    </Card>
  );
}
