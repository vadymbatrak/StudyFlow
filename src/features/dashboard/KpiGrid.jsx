import { Card } from '../../components/ui';
import styles from './DashboardWidgets.module.css';

export function KpiGrid({ stats }) {
  const items = [
    {
      label: 'Активні дедлайни',
      value: String(stats.active),
      note: `${stats.urgent} термінових (≤ 3 дні)`,
      warn: stats.urgent > 0,
    },
    {
      label: 'Виконано за семестр',
      value: `${stats.done} / ${stats.total}`,
      note: `${stats.completionPercent}% навчального плану`,
      warn: false,
    },
    {
      label: 'Прогноз середнього балу',
      value: (85 + stats.completionPercent * 0.14).toFixed(1),
      note: 'Оновлюється автоматично',
      warn: false,
    },
    {
      label: 'Фокус-сесії (тиждень)',
      value: '14.5 год',
      note: 'Ціль: 15 год / тиждень',
      warn: false,
    },
  ];

  return (
    <div className={styles.kpiGrid}>
      {items.map((item) => (
        <Card key={item.label}>
          <div className={styles.kpiLabel}>{item.label}</div>
          <div className={styles.kpiValue}>{item.value}</div>
          <div className={`${styles.kpiNote} ${item.warn ? styles.kpiNoteWarn : ''}`}>
            {item.note}
          </div>
        </Card>
      ))}
    </div>
  );
}
