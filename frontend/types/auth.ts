export interface LoginRequest {
  login: string;
  password: string;
}

export interface LoginResponse {
  accessToken: string;
  userId: string;
  role: string;
  user: {
    id: string;
    login: string;
    firstName?: string;
    lastName?: string;
    email?: string;
    phone?: string;
    role: string;
  };
}

export interface User {
  id: string;
  login: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
  role: string;
}

export type UserRole = 'SUPERADMIN' | 'ADMIN' | 'STAFF' | 'TEACHER' | 'STUDENT' | 'PARENT';

export interface AuthContextType {
  user: User | null;
  loading: boolean;
  isAuthenticated: boolean;
  login: (credentials: LoginRequest) => Promise<void>;
  logout: () => Promise<void>;
  refreshUser: () => Promise<void>;
}
