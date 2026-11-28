import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button, Input } from '../../components/ui';
import { useAuth } from '../../hooks';
import styles from './AuthForm.module.css';

export function AuthForm() {
  const [mode, setMode] = useState('login');
  const [name, setName] = useState('');
  const [group, setGroup] = useState('ІПЗ-11');
  const [email, setEmail] = useState('student.ipz@student.uzhnu.edu.ua');
  const [password, setPassword] = useState('123456');

  const { login, register, loginWithOAuth, loading, error, setError } = useAuth();
  const navigate = useNavigate();

  const switchMode = (nextMode) => {
    setMode(nextMode);
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (mode === 'login') {
        await login({ email, password });
      } else {
        await register({ name, email, password, group });
      }
      navigate('/dashboard');
    } catch {
      // Помилка відображається через стан error із useAuth
    }
  };

  const handleOAuth = (provider) => {
    loginWithOAuth(provider);
    navigate('/dashboard');
  };

  return (
    <div className={styles.card}>
      <div className={styles.tabs} role="tablist">
        <button
          type="button"
          onClick={() => switchMode('login')}
          className={`${styles.tab} ${mode === 'login' ? styles.tabActive : ''}`}
        >
          Вхід в акаунт
        </button>
        <button
          type="button"
          onClick={() => switchMode('register')}
          className={`${styles.tab} ${mode === 'register' ? styles.tabActive : ''}`}
        >
          Реєстрація
        </button>
      </div>

      <h2 className={styles.title}>
        {mode === 'login' ? 'З поверненням!' : 'Створити акаунт студента'}
      </h2>
      <p className={styles.subtitle}>
        {mode === 'login'
          ? 'Увійдіть за допомогою університетської пошти або GitHub'
          : 'Заповніть дані для підключення до вашої навчальної групи'}
      </p>

      <form className={styles.form} onSubmit={handleSubmit}>
        {mode === 'register' && (
          <>
            <Input
              id="auth-name"
              label="Ім’я та прізвище"
              placeholder="Іван Петренко"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
            <Input
              id="auth-group"
              label="Академічна група"
              placeholder="ІПЗ-11"
              value={group}
              onChange={(e) => setGroup(e.target.value)}
            />
          </>
        )}

        <Input
          id="auth-email"
          type="email"
          label="Електронна пошта (Університетський домен)"
          placeholder="student.ipz@student.uzhnu.edu.ua"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <Input
          id="auth-password"
          type="password"
          label="Пароль"
          placeholder="Мінімум 4 символи"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />

        {error && (
          <div
            role="alert"
            style={{
              padding: '10px 12px',
              borderRadius: '8px',
              backgroundColor: '#fee2e2',
              color: '#b91c1c',
              fontSize: '0.8rem',
              fontWeight: 600,
            }}
          >
            {error}
          </div>
        )}

        <div className={styles.optionsRow}>
          <label className={styles.checkboxLabel}>
            <input type="checkbox" defaultChecked />
            <span>Запам&apos;ятати мене</span>
          </label>
          <a href="#forgot" className={styles.link} onClick={(e) => e.preventDefault()}>
            Забули пароль?
          </a>
        </div>

        <Button type="submit" variant="primary" fullWidth>
          {loading
            ? 'Завантаження...'
            : mode === 'login'
              ? 'Увійти до StudyFlow'
              : 'Зареєструватися'}
        </Button>
      </form>

      <div className={styles.divider}>— або продовжити через —</div>

      <div className={styles.oauthGrid}>
        <Button variant="outline" onClick={() => handleOAuth('Google')}>
          Google (УжНУ)
        </Button>
        <Button variant="outline" onClick={() => handleOAuth('GitHub')}>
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
