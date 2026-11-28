import styles from './Button.module.css';

export function Button({
  children,
  variant = 'primary',
  fullWidth = false,
  type = 'button',
  onClick,
}) {
  const classes = [
    styles.button,
    styles[variant],
    fullWidth ? styles.fullWidth : '',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button type={type} className={classes} onClick={onClick}>
      {children}
    </button>
  );
}
