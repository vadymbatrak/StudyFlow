import styles from './Tasks.module.css';

const SUBJECTS = [
  'Усі предмети',
  'Веб-технології',
  'Програмування (C)',
  'Бази даних',
  'Вища математика',
];

export function SubjectFilterBar({ selected, onSelect, totalCount }) {
  return (
    <div className={styles.filters}>
      {SUBJECTS.map((subject) => {
        const isActive = selected === subject;
        const label = subject === 'Усі предмети' ? `${subject} (${totalCount})` : subject;
        return (
          <button
            key={subject}
            type="button"
            onClick={() => onSelect(subject)}
            className={`${styles.pill} ${isActive ? styles.pillActive : ''}`}
          >
            {label}
          </button>
        );
      })}
    </div>
  );
}
