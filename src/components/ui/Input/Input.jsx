import styles from './Input.module.css';

export function Input({ label, id, type = 'text', placeholder = '', defaultValue = '' }) {
  return (
    <div className={styles.field}>
      {label && (
        <label htmlFor={id} className={styles.label}>
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        placeholder={placeholder}
        defaultValue={defaultValue}
        className={styles.input}
      />
    </div>
  );
}
