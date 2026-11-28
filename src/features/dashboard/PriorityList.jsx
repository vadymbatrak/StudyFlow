import { Link } from 'react-router-dom';
import { Badge, Card } from '../../components/ui';
import styles from './DashboardWidgets.module.css';

export function PriorityList({ tasks = [] }) {
  const prioritized = [...tasks]
    .filter((t) => t.status !== 'done')
    .sort((a, b) => b.priorityScore - a.priorityScore)
    .slice(0, 4);

  return (
    <Card>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Пріоритетні дедлайни (Smart Priority Score)</h2>
        <Link to="/tasks" className={styles.sectionLink} style={{ textDecoration: 'none' }}>
          Усі завдання →
        </Link>
      </div>
      <div className={styles.list}>
        {prioritized.length === 0 ? (
          <p className={styles.taskMeta}>Усі навчальні завдання виконано!</p>
        ) : (
          prioritized.map((task) => (
            <div key={task.id} className={styles.taskRow}>
              <div>
                <div className={styles.taskTitle}>{task.title}</div>
                <div className={styles.taskMeta}>
                  {task.subject} • Вага: {task.points} балів • Дедлайн: {task.deadline}
                </div>
              </div>
              <Badge tone={task.priorityTone}>{task.priorityLabel}</Badge>
            </div>
          ))
        )}
      </div>
    </Card>
  );
}
