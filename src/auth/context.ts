import { createContext } from 'react';
import type { Role, User } from '../app/types';

export interface AuthContextValue {
  user: User | null;
  login: (name: string, role?: Role) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextValue | undefined>(undefined);
