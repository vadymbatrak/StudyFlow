import styles from './Input.module.css';

export function Input({
  label,
  id,
  type = 'text',
  placeholder = '',
  value,
  defaultValue,
  onChange,
  error = '',
  required = false,
}) {
  const inputProps =
    value !== undefined
      ? { value, onChange }
      : { defaultValue, onChange };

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
        required={required}
        className={`${styles.input} ${error ? styles.inputError : ''}`}
        {...inputProps}
      />
      {error && <span className={styles.errorText}>{error}</span>}
    </div>
  );
}
