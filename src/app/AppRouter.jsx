import { Navigate, Route, Routes } from 'react-router-dom';
import { MainLayout } from '../layouts/MainLayout/MainLayout';
import { AuthPage } from '../pages/AuthPage/AuthPage';
import { DashboardPage } from '../pages/DashboardPage/DashboardPage';
import { KanbanPage } from '../pages/KanbanPage/KanbanPage';
import { GroupHubPage } from '../pages/GroupHubPage/GroupHubPage';
import { NotFoundPage } from '../pages/NotFoundPage/NotFoundPage';

export function AppRouter() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dashboard" replace />} />
      <Route path="/auth" element={<AuthPage />} />
      <Route path="/auth/login" element={<AuthPage />} />
      <Route path="/auth/register" element={<AuthPage />} />

      <Route element={<MainLayout />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        <Route path="/tasks" element={<KanbanPage />} />
        <Route path="/groups" element={<GroupHubPage />} />
      </Route>

      <Route path="*" element={<NotFoundPage />} />
    </Routes>
  );
}
