import styles from './MainLayout.module.css';

const NAV_ITEMS = [
  { id: 'dashboard', label: 'Головний дашборд' },
  { id: 'kanban', label: 'Завдання та лаби' },
  { id: 'groups', label: 'Груповий хаб (ІПЗ-11)' },
  { id: 'auth', label: 'Авторизація (вихід)' },
];

export function MainLayout({ activePage = 'dashboard', onSelectPage, children }) {
  return (
    <div className={styles.shell}>
      <aside className={styles.sidebar}>
        <div>
          <div className={styles.logo}>
            Study<span className={styles.logoAccent}>Flow</span>
          </div>
          <nav className={styles.nav} aria-label="Основна навігація">
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectPage && onSelectPage(item.id)}
                className={`${styles.navItem} ${
                  activePage === item.id ? styles.navItemActive : ''
                }`}
              >
                {item.label}
              </button>
            ))}
          </nav>
        </div>

        <div className={styles.userBox}>
          <div className={styles.userName}>Студент І курсу</div>
          <div>ФІТ • Інженерія ПЗ</div>
        </div>
      </aside>

      <main className={styles.main}>{children}</main>

      <nav className={styles.mobileNav} aria-label="Мобільна навігація">
        {NAV_ITEMS.map((item) => (
          <button
            key={item.id}
            type="button"
            onClick={() => onSelectPage && onSelectPage(item.id)}
            className={`${styles.mobileItem} ${
              activePage === item.id ? styles.mobileItemActive : ''
            }`}
          >
            {item.label.split(' ')[0]}
          </button>
        ))}
      </nav>
    </div>
  );
}
