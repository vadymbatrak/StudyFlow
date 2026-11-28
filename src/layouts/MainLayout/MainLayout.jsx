import { Link, NavLink, Outlet } from 'react-router-dom';
import styles from './MainLayout.module.css';

const NAV_ITEMS = [
  { to: '/dashboard', label: 'Головний дашборд', mobileLabel: 'Дашборд' },
  { to: '/tasks', label: 'Завдання та лаби', mobileLabel: 'Задачі' },
  { to: '/groups', label: 'Груповий хаб (ІПЗ-11)', mobileLabel: 'Група' },
  { to: '/auth', label: 'Авторизація (вихід)', mobileLabel: 'Вихід' },
];

export function MainLayout() {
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
          </nav>
        </div>

        <div className={styles.userBox}>
          <div className={styles.userName}>Студент І курсу</div>
          <div>ФІТ • Інженерія ПЗ</div>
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
      </nav>
    </div>
  );
}
