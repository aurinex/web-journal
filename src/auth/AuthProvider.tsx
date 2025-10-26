// auth/AuthProvider.tsx (новый файл — замени текущий AuthContext.tsx)
import { useMemo, useState, type ReactNode, useEffect } from 'react';
import { AuthContext } from './context';

function parseJwt(token: string): { role?: string; name?: string } | null {
  try {
    const [, payload] = token.split('.');
    return JSON.parse(atob(payload));
  } catch { return null; }
}

export default function AuthProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('token'));
  const [role, setRole] = useState<'student'|'teacher'|'admin'|null>(null);
  const [name, setName] = useState<string | null>(null);

  useEffect(() => {
    if (token) {
      const data = parseJwt(token);
      const r = (data?.role ?? 'student') as 'student'|'teacher'|'admin';
      setRole(r);
      setName(data?.name ?? null);
      localStorage.setItem('token', token);
    } else {
      setRole(null);
      setName(null);
      localStorage.removeItem('token');
    }
  }, [token]);

  useEffect(() => {
    import('../app/api').then(({ attachAuth }) => attachAuth(token));
  }, [token]);

  const value = useMemo(() => ({
    auth: { token, role, name },
    loginWithToken: async (t: string) => { setToken(t); },
    logout: () => setToken(null),
  }), [token, role, name]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}