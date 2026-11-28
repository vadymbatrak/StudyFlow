import { Badge, Card } from '../../components/ui';
import styles from './Groups.module.css';

export function ProjectTracker({ projects = [], onCycleStatus }) {
  return (
    <Card>
      <h2 className={styles.sectionTitle}>
        Командний проєкт: Веб-портал факультету (натисніть на статус для оновлення)
      </h2>
      {projects.map((item) => (
        <div key={item.id} className={styles.projectRow}>
          <span>{item.role}</span>
          <button
            type="button"
            onClick={() => onCycleStatus && onCycleStatus(item.id)}
            style={{ background: 'none', border: 'none', cursor: 'pointer' }}
          >
            <Badge tone={item.tone}>{item.status}</Badge>
          </button>
        </div>
      ))}
    </Card>
  );
}
