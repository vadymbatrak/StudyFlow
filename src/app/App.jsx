import { useState } from 'react';
import { MainLayout } from '../layouts/MainLayout/MainLayout';
import { AuthPage } from '../pages/AuthPage/AuthPage';
import { DashboardPage } from '../pages/DashboardPage/DashboardPage';
import { KanbanPage } from '../pages/KanbanPage/KanbanPage';
import { GroupHubPage } from '../pages/GroupHubPage/GroupHubPage';
import styles from './App.module.css';

const VIEWS = [
  { id: 'auth', label: 'Авторизація' },
  { id: 'dashboard', label: 'Дашборд' },
  { id: 'kanban', label: 'Kanban-дошка' },
  { id: 'groups', label: 'Груповий хаб' },
];

function App() {
  // Тимчасовий перемикач для перегляду зверстаних сторінок до підключення React Router у Лаб №5
  const [activeView, setActiveView] = useState('dashboard');

  const renderPage = () => {
    if (activeView === 'auth') {
      return <AuthPage />;
    }

    return (
      <MainLayout activePage={activeView} onSelectPage={setActiveView}>
        {activeView === 'dashboard' && <DashboardPage />}
        {activeView === 'kanban' && <KanbanPage />}
        {activeView === 'groups' && <GroupHubPage />}
      </MainLayout>
    );
  };

  return (
    <>
      <div className={styles.previewBar}>
        <span className={styles.previewLabel}>Лаб №4 (Попередній перегляд сторінок):</span>
        {VIEWS.map((view) => (
          <button
            key={view.id}
            type="button"
            onClick={() => setActiveView(view.id)}
            className={`${styles.previewBtn} ${
              activeView === view.id ? styles.previewBtnActive : ''
            }`}
          >
            {view.label}
          </button>
        ))}
      </div>
      {renderPage()}
    </>
  );
}

export default App;
