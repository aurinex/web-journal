import { createContext } from 'react';
export interface AuthCtx {
  auth: { token: string|null; role: 'student'|'teacher'|'admin'|null; name?: string|null };
  loginWithToken: (token: string) => Promise<void>;
  logout: () => void;
}
export const AuthContext = createContext<AuthCtx | null>(null);
