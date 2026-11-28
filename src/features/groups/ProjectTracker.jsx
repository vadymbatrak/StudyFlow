import { Badge, Card } from '../../components/ui';
import styles from './Groups.module.css';

const TASKS = [
  { role: 'UI/UX Мокапи та Дизайн-система — Марія В.', status: 'Готово', tone: 'green' },
  { role: 'Frontend верстка (React + CSS Modules) — Студент І курсу', status: 'У процесі (70%)', tone: 'blue' },
  { role: 'База даних та REST API — Дмитро С.', status: "На рев'ю", tone: 'amber' },
];

export function ProjectTracker() {
  return (
    <Card>
      <h2 className={styles.sectionTitle}>Командний проєкт: Веб-портал факультету</h2>
      {TASKS.map((item) => (
        <div key={item.role} className={styles.projectRow}>
          <span>{item.role}</span>
          <Badge tone={item.tone}>{item.status}</Badge>
        </div>
      ))}
    </Card>
  );
}
