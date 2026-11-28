import styles from './Tasks.module.css';

const SUBJECTS = [
  'Усі предмети (10)',
  'Веб-технології',
  'Програмування (C)',
  'Бази даних',
  'Вища математика',
];

export function SubjectFilterBar() {
  return (
    <div className={styles.filters}>
      {SUBJECTS.map((label, index) => (
        <button
          key={label}
          type="button"
          className={`${styles.pill} ${index === 0 ? styles.pillActive : ''}`}
        >
          {label}
        </button>
      ))}
    </div>
  );
}
