import { Navigate, useLocation } from 'react-router-dom';
import type { ReactNode } from 'react';
import { useAuth } from './useAuth';
import type { Role } from '../app/types';

export function RequireAuth({ children }: { children: ReactNode }) {
  const { auth } = useAuth();
  const location = useLocation();
  if (!auth.token) return <Navigate to="/login" state={{ from: location }} replace />;
  return <>{children}</>;
}

export function RequireRole({ children, role }: { children: ReactNode; role: Role; }) {
  const { auth } = useAuth();
  const location = useLocation();
  if (!auth.token) return <Navigate to="/login" state={{ from: location }} replace />;
  if (auth.role !== role) return <Navigate to="/" state={{ from: location }} replace />;
  return <>{children}</>;
}
