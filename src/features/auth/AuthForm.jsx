import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../../components/ui';
import styles from './AuthForm.module.css';

export function AuthForm() {
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    navigate('/dashboard');
  };

  return (
    <div className={styles.card}>
      <div className={styles.tabs} role="tablist">
        <button type="button" className={`${styles.tab} ${styles.tabActive}`}>
          Вхід в акаунт
        </button>
        <button type="button" className={styles.tab}>
          Реєстрація
        </button>
      </div>

      <h2 className={styles.title}>З поверненням!</h2>
      <p className={styles.subtitle}>Увійдіть за допомогою університетської пошти або GitHub</p>

      <form className={styles.form} onSubmit={handleSubmit}>
        <Input
          id="auth-email"
          type="email"
          label="Електронна пошта (Університетський домен)"
          placeholder="student.ipz@student.uzhnu.edu.ua"
        />
        <Input
          id="auth-password"
          type="password"
          label="Пароль"
          placeholder="Введіть пароль"
        />

        <div className={styles.optionsRow}>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" defaultChecked />
            <span>Запам&apos;ятати мене</span>
          </label>
          <a href="#forgot" className={styles.link}>
            Забули пароль?
          </a>
        </div>

        <Button type="submit" variant="primary" fullWidth>
          Увійти до StudyFlow
        </Button>
      </form>

      <div className={styles.divider}>— або продовжити через —</div>

      <div className={styles.oauthGrid}>
        <Button variant="outline" onClick={() => navigate('/dashboard')}>
          Google (УжНУ)
        </Button>
        <Button variant="outline" onClick={() => navigate('/dashboard')}>
          GitHub Account
        </Button>
      </div>

      <div className={styles.infoBox}>
        <strong>Автоматичне визначення групи:</strong> при вході через університетську пошту система
        автоматично підключає ваш розклад та груповий хаб.
      </div>
    </div>
  );
}
