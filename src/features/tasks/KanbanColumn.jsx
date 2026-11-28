import { TaskCard } from './TaskCard';
import styles from './Tasks.module.css';

export function KanbanColumn({ title, tasks }) {
  return (
    <section className={styles.column}>
      <div className={styles.columnHeader}>
        <h2 className={styles.columnTitle}>{title}</h2>
        <span className={styles.counter}>{tasks.length}</span>
      </div>
      {tasks.map((task) => (
        <TaskCard key={task.title} {...task} />
      ))}
    </section>
  );
}
