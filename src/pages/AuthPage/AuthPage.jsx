import { AuthLayout } from '../../layouts/AuthLayout/AuthLayout';
import { AuthForm } from '../../features/auth/AuthForm';

export function AuthPage() {
  return (
    <AuthLayout>
      <AuthForm />
    </AuthLayout>
  );
}
