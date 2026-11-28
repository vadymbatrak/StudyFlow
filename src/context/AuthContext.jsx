import { createContext, useCallback, useEffect, useState } from 'react';
import { apiRequest, getStoredToken, setStoredToken } from '../services/api';

const USER_KEY = 'studyflow_user';

export const AuthContext = createContext(null);

function formatNameFromEmail(email) {
  const prefix = email.split('@')[0] || 'Студент';
  return prefix
    .split(/[._-]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const saved = localStorage.getItem(USER_KEY);
      return saved ? JSON.parse(saved) : null;
    } catch {
      return null;
    }
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (user) {
      localStorage.setItem(USER_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(USER_KEY);
    }
  }, [user]);

  // Перевірка активної сесії на Express-сервері при старті
  useEffect(() => {
    const token = getStoredToken();
    if (!token || token.includes('demo-token')) return;
    apiRequest('/auth/me')
      .then((data) => {
        if (data?.user) setUser(data.user);
      })
      .catch((err) => {
        if (err.status === 401) {
          setStoredToken(null);
          setUser(null);
        }
      });
  }, []);

  const login = useCallback(async ({ email, password }) => {
    setLoading(true);
    setError('');
    try {
      if (!email || !email.includes('@')) {
        throw new Error('Введіть коректну електронну пошту');
      }
      if (!password || password.length < 4) {
        throw new Error('Пароль має містити щонайменше 4 символи');
      }

      try {
        const data = await apiRequest('/auth/login', {
          method: 'POST',
          body: JSON.stringify({ email, password }),
        });
        setStoredToken(data.token);
        setUser(data.user);
        return data.user;
      } catch (networkErr) {
        if (networkErr.status) {
          throw networkErr;
        }
        const fallbackUser = {
          id: 'local-1',
          name: formatNameFromEmail(email),
          email,
          group: 'ІПЗ-11',
          faculty: 'ФІТ • Інженерія ПЗ',
        };
        setStoredToken('local-demo-token');
        setUser(fallbackUser);
        return fallbackUser;
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const register = useCallback(async ({ name, email, password, group = 'ІПЗ-11' }) => {
    setLoading(true);
    setError('');
    try {
      if (!name || name.trim().length < 2) {
        throw new Error('Введіть ваше ім’я та прізвище');
      }
      if (!email || !email.includes('@')) {
        throw new Error('Введіть коректну університетську пошту');
      }
      if (!password || password.length < 4) {
        throw new Error('Пароль має містити щонайменше 4 символи');
      }

      try {
        const data = await apiRequest('/auth/register', {
          method: 'POST',
          body: JSON.stringify({ name: name.trim(), email, password, group }),
        });
        setStoredToken(data.token);
        setUser(data.user);
        return data.user;
      } catch (networkErr) {
        if (networkErr.status) {
          throw networkErr;
        }
        const fallbackUser = {
          id: `local-${Date.now()}`,
          name: name.trim(),
          email,
          group: group || 'ІПЗ-11',
          faculty: 'ФІТ • Інженерія ПЗ',
        };
        setStoredToken('local-demo-token');
        setUser(fallbackUser);
        return fallbackUser;
      }
    } catch (err) {
      setError(err.message);
      throw err;
    } finally {
      setLoading(false);
    }
  }, []);

  const loginWithOAuth = useCallback(async (provider) => {
    try {
      const data = await apiRequest('/auth/login', {
        method: 'POST',
        body: JSON.stringify({
          email: 'student.ipz@student.uzhnu.edu.ua',
          password: '123456',
        }),
      });
      setStoredToken(data.token);
      setUser(data.user);
      return data.user;
    } catch {
      const demoUser = {
        id: 'oauth-1',
        name: provider === 'GitHub' ? 'GitHub Студент' : 'Студент УжНУ',
        email: 'student.ipz@student.uzhnu.edu.ua',
        group: 'ІПЗ-11',
        faculty: 'ФІТ • Інженерія ПЗ',
      };
      setStoredToken('oauth-demo-token');
      setUser(demoUser);
      return demoUser;
    }
  }, []);

  const logout = useCallback(() => {
    setStoredToken(null);
    setUser(null);
  }, []);

  const isAuthenticated = Boolean(user && getStoredToken());

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated,
        loading,
        error,
        setError,
        login,
        register,
        loginWithOAuth,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
