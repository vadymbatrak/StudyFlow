import { Badge } from '../../components/ui';
import styles from './Tasks.module.css';

const STATUS_ORDER = ['planned', 'in_progress', 'review', 'done'];

export function TaskCard({
  id,
  subject,
  tone,
  title,
  description,
  deadline,
  points,
  status,
  priorityScore,
  onMove,
  onDelete,
}) {
  const idx = STATUS_ORDER.indexOf(status);
  const canPrev = idx > 0;
  const canNext = idx >= 0 && idx < STATUS_ORDER.length - 1;

  return (
    <article className={styles.taskCard} data-testid="task-card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6 }}>
        <Badge tone={tone}>{subject}</Badge>
        {status !== 'done' && (
          <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#64748b' }}>
            Score: {priorityScore}
          </span>
        )}
      </div>
      <h3 className={styles.taskTitle}>{title}</h3>
      {description && <p className={styles.taskDesc}>{description}</p>}
      <div className={styles.taskFooter}>
        <span>{deadline}</span>
        <span className={styles.points}>{points} балів</span>
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 10, gap: 6 }}>
        <div style={{ display: 'flex', gap: 4 }}>
          {canPrev && (
            <button
              type="button"
              onClick={() => onMove(id, STATUS_ORDER[idx - 1])}
              title="Попередній статус"
              style={{
                padding: '3px 8px',
                fontSize: '0.75rem',
                borderRadius: 6,
                border: '1px solid #cbd5e1',
                background: '#f8fafc',
                cursor: 'pointer',
              }}
            >
              ←
            </button>
          )}
          {canNext && (
            <button
              type="button"
              onClick={() => onMove(id, STATUS_ORDER[idx + 1])}
              title="Наступний статус"
              style={{
                padding: '3px 8px',
                fontSize: '0.75rem',
                borderRadius: 6,
                border: '1px solid #cbd5e1',
                background: '#eff6ff',
                color: '#1d4ed8',
                fontWeight: 700,
                cursor: 'pointer',
              }}
            >
              →
            </button>
          )}
        </div>
        <button
          type="button"
          onClick={() => onDelete(id)}
          title="Видалити задачу"
          style={{
            padding: '3px 8px',
            fontSize: '0.75rem',
            borderRadius: 6,
            border: '1px solid #fecaca',
            background: '#fef2f2',
            color: '#b91c1c',
            cursor: 'pointer',
          }}
        >
          ×
        </button>
      </div>
    </article>
  );
}
