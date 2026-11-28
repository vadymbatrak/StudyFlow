import { Link } from 'react-router-dom';
import { Badge, Card } from '../../components/ui';
import styles from './DashboardWidgets.module.css';

const DEADLINES = [
  {
    title: 'Лабораторна №5: Маршрутизація React Router',
    meta: 'Веб-технології • Вага: 10 балів • Дедлайн: Завтра, 23:59',
    badge: 'Критичний (96)',
    tone: 'red',
  },
  {
    title: 'Лабораторна №4: Робота з вказівниками та файлами',
    meta: 'Програмування (C) • Вага: 15 балів • Дедлайн: Через 3 дні',
    badge: 'Високий (84)',
    tone: 'amber',
  },
  {
    title: 'ER-діаграма та DDL-скрипт бази даних',
    meta: 'Бази даних • Вага: 12 балів • Дедлайн: Через 5 днів',
    badge: 'Середній (68)',
    tone: 'blue',
  },
  {
    title: 'Індивідуальне завдання: Матричні рівняння',
    meta: 'Вища математика • Вага: 8 балів • Дедлайн: Через 8 днів',
    badge: 'Низький (45)',
    tone: 'green',
  },
];

export function PriorityList() {
  return (
    <Card>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Пріоритетні дедлайни (Smart Priority Score)</h2>
        <Link to="/tasks" className={styles.sectionLink} style={{ textDecoration: 'none' }}>
          Усі завдання →
        </Link>
      </div>
      <div className={styles.list}>
        {DEADLINES.map((task) => (
          <div key={task.title} className={styles.taskRow}>
            <div>
              <div className={styles.taskTitle}>{task.title}</div>
              <div className={styles.taskMeta}>{task.meta}</div>
            </div>
            <Badge tone={task.tone}>{task.badge}</Badge>
          </div>
        ))}
      </div>
    </Card>
  );
}
