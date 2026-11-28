import { Link, NavLink, Outlet, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks';
import styles from './MainLayout.module.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Головний дашборд', mobileLabel: 'Дашборд' },
  { to: '/tasks', label: 'Завдання та лаби', mobileLabel: 'Задачі' },
  { to: '/groups', label: 'Груповий хаб', mobileLabel: 'Група' },
];

export function MainLayout() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/auth');
  };

  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div>
          <Link to="/dashboard" className={styles.logo}>
            Study<span className={styles.logoAccent}>Flow</span>
          </Link>
          <nav className={styles.nav} aria-label="Основна навігація">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `${styles.navItem} ${isActive ? styles.navItemActive : ''}`
                }
              >
                {item.label}
              </NavLink>
            ))}
            <button
              type="button"
              onClick={handleLogout}
              className={styles.navItem}
              style={{
                background: 'transparent',
                border: 'none',
                textAlign: 'left',
                cursor: 'pointer',
              }}
            >
              Вийти з акаунту
            </button>
          </nav>
        </div>

        <div className={styles.userBox}>
          <div className={styles.userName}>{user?.name || 'Студент І курсу'}</div>
          <div>
            {user?.group || 'ІПЗ-11'} • {user?.faculty || 'ФІТ • Інженерія ПЗ'}
          </div>
        </div>
      </aside>

      <main className={styles.main}>
        <Outlet />
      </main>

      <nav className={styles.mobileNav} aria-label="Мобільна навігація">
        {NAV_ITEMS.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `${styles.mobileItem} ${isActive ? styles.mobileItemActive : ''}`
            }
          >
            {item.mobileLabel}
          </NavLink>
        ))}
        <button
          type="button"
          onClick={handleLogout}
          className={styles.mobileItem}
          style={{ background: 'none', border: 'none', cursor: 'pointer' }}
        >
          Вихід
        </button>
      </nav>
    </div>
  );
}
