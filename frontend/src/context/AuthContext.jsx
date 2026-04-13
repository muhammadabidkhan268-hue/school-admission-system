import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import api, { authStorageKey } from '../api/api';

const AuthContext = createContext(null);

const buildAvatar = (seed) =>
  `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(seed)}&backgroundColor=2563eb&textColor=ffffff`;

const getRoleFromToken = (token) => {
  if (!token) return null;

  try {
    const [, payload] = token.split('.');
    if (!payload) return null;

    const normalized = payload.replace(/-/g, '+').replace(/_/g, '/');
    const decoded = JSON.parse(atob(normalized));
    return decoded?.role || null;
  } catch {
    return null;
  }
};

const normalizeAuth = (data) => {
  const token = data?.token || null;
  const derivedRole = data?.user?.role || getRoleFromToken(token) || 'user';

  return {
    token,
    user: data?.user
      ? {
          ...data.user,
          role: derivedRole,
          avatar: buildAvatar(data.user.name || data.user.email)
        }
      : null
  };
};

export const AuthProvider = ({ children }) => {
  const [auth, setAuth] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const hydrateAuth = async () => {
      try {
        const stored = localStorage.getItem(authStorageKey);
        if (!stored) {
          setLoading(false);
          return;
        }

        const parsed = JSON.parse(stored);
        const normalized = normalizeAuth(parsed);
        localStorage.setItem(authStorageKey, JSON.stringify(normalized));
        setAuth(normalized);

        const fresh = await api.get('/auth/me');
        const refreshed = normalizeAuth(fresh);
        localStorage.setItem(authStorageKey, JSON.stringify(refreshed));
        setAuth(refreshed);
      } catch {
        localStorage.removeItem(authStorageKey);
        setAuth(null);
      } finally {
        setLoading(false);
      }
    };

    hydrateAuth();
  }, []);

  const persistAuth = (data) => {
    const normalized = normalizeAuth(data);

    localStorage.setItem(authStorageKey, JSON.stringify(normalized));
    setAuth(normalized);
    return normalized;
  };

  const login = async ({ email, password }) => {
    try {
      const data = await api.post('/auth/login', { email, password });
      persistAuth(data);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const signup = async ({ name, email, password }) => {
    try {
      const data = await api.post('/auth/signup', { name, email, password });
      persistAuth(data);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message };
    }
  };

  const logout = () => {
    localStorage.removeItem(authStorageKey);
    setAuth(null);
  };

  const value = useMemo(
    () => ({
      user: auth?.user || null,
      token: auth?.token || null,
      loading,
      login,
      signup,
      logout,
      isAuthenticated: !!auth?.token,
      isAdmin: auth?.user?.role === 'admin'
    }),
    [auth, loading]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error('useAuth must be used within <AuthProvider>');
  return ctx;
};

export default AuthContext;
