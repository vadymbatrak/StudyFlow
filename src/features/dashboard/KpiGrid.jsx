import { Card } from '../../components/ui';
import styles from './DashboardWidgets.module.css';

const KPI_ITEMS = [
  { label: 'Активні дедлайни', value: '4', note: "2 завдання до п'ятниці", warn: true },
  { label: 'Виконано за семестр', value: '18 / 24', note: '75% навчального плану', warn: false },
  { label: 'Прогноз середнього балу', value: '91.4', note: '+2.1 бала за місяць', warn: false },
  { label: 'Фокус-сесії (тиждень)', value: '14.5 год', note: 'Ціль: 15 год / тиждень', warn: false },
];

export function KpiGrid() {
  return (
    <div className={styles.kpiGrid}>
      {KPI_ITEMS.map((item) => (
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
