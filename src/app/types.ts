export type Role = 'student' | 'teacher' | 'admin';

export interface User {
  id: string;        // фронтовый uuid (не телеграм)
  name: string;
  role: Role;
}

export interface AuthState {
  token: string | null;     // JWT с бэка
  role: Role | null;
  tgId?: number | null;     // при желании — user_id из /me
  name?: string | null;
}
