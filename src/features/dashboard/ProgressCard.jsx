import { Card } from '../../components/ui';
import styles from './DashboardWidgets.module.css';

const SUBJECTS = [
  { name: 'Веб-технології та дизайн', percent: 80, color: '#2563eb' },
  { name: 'Алгоритмізація та програмування', percent: 72, color: '#10b981' },
  { name: 'Організація баз даних', percent: 65, color: '#8b5cf6' },
];

export function ProgressCard() {
  return (
    <Card>
      <div className={styles.sectionHeader}>
        <h2 className={styles.sectionTitle}>Прогрес по дисциплінах</h2>
        <span className={styles.sectionLink}>Детальніше →</span>
      </div>
      {SUBJECTS.map((subj) => (
        <div key={subj.name} className={styles.progressItem}>
          <div className={styles.progressHead}>
            <span>{subj.name}</span>
            <strong>{subj.percent}%</strong>
          </div>
          <div className={styles.progressTrack}>
            <div
              className={styles.progressFill}
              style={{ width: `${subj.percent}%`, backgroundColor: subj.color }}
            />
          </div>
        </div>
      ))}
    </Card>
  );
}
