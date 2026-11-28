import { Badge } from '../../components/ui';
import styles from './Tasks.module.css';

export function TaskCard({ subject, tone, title, description, deadline, points }) {
  return (
    <article className={styles.taskCard}>
      <Badge tone={tone}>{subject}</Badge>
      <h3 className={styles.taskTitle}>{title}</h3>
      {description && <p className={styles.taskDesc}>{description}</p>}
      <div className={styles.taskFooter}>
        <span>{deadline}</span>
        <span className={styles.points}>{points}</span>
      </div>
    </article>
  );
}
