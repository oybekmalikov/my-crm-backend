'use client';

import React, { createContext, useContext, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { authAPI, SignInResponseData } from '@/lib/api/modules/auth';
import { setCookie, getCookie, removeCookie } from '@/lib/cookies';
import { apiClient } from '@/lib/api/client';

export interface AuthUser extends Partial<SignInResponseData> {
  login: string;
  userId?: string;
  role?: string;
  firstName?: string;
  lastName?: string;
  email?: string;
  phone?: string;
}

export interface AuthContextType {
  user: AuthUser | null;
  isLoading: boolean;
  isAuthenticated: boolean;
  login: (login: string, password: string) => Promise<void>;
  logout: () => Promise<void>;
  setUser: (user: AuthUser | null) => void;
  refreshUser?: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const ROLE_REDIRECTS: Record<string, string> = {
  SUPERADMIN: '/admin',
  ADMIN: '/admin',
  STAFF: '/admin',
  TEACHER: '/teacher',
  STUDENT: '/student',
  PARENT: '/parent',
};

export function getRedirectPathByRole(role?: string): string {
  if (!role) return '/dashboard';
  const normalized = role.toUpperCase();
  return ROLE_REDIRECTS[normalized] || '/dashboard';
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const router = useRouter();

  // Initialize from cookies / localStorage on mount
  useEffect(() => {
    const initAuth = async () => {
      try {
        const token = localStorage.getItem('accessToken') || getCookie('accessToken');
        const storedUser = localStorage.getItem('user');

        if (token && storedUser) {
          const parsedUser = JSON.parse(storedUser);
          setUser(parsedUser);

          // Keep cookies in sync
          if (!getCookie('accessToken')) {
            setCookie('accessToken', token, 7);
          }
          if (parsedUser.role && !getCookie('role')) {
            setCookie('role', parsedUser.role, 7);
          }
        } else if (token) {
          const role = localStorage.getItem('role') || getCookie('role') || '';
          const userId = localStorage.getItem('userId') || getCookie('userId') || '';
          setUser({ login: '', role, userId, accessToken: token });
        }
      } catch (error) {
        console.error('Failed to initialize auth:', error);
        removeCookie('accessToken');
        removeCookie('role');
        removeCookie('userId');
        localStorage.removeItem('accessToken');
        localStorage.removeItem('user');
        localStorage.removeItem('role');
        localStorage.removeItem('userId');
      } finally {
        setIsLoading(false);
      }
    };

    initAuth();
  }, []);

  const login = async (login: string, password: string) => {
    setIsLoading(true);
    try {
      const response = await authAPI.login({ login, password });
      
      // Response structure can be envelope { data: { accessToken, userId, role } } or direct
      const payload: any = response?.data || response;
      const accessToken: string = payload?.accessToken;
      const userId: string = payload?.userId || payload?.id || '';
      const role: string = payload?.role || '';

      if (!accessToken) {
        throw new Error('Access token is missing in login response');
      }

      // 1. Save to cookies (Crucial for Next.js middleware and SSR)
      setCookie('accessToken', accessToken, 7);
      if (role) setCookie('role', role, 7);
      if (userId) setCookie('userId', userId, 7);

      // 2. Save to localStorage
      localStorage.setItem('accessToken', accessToken);
      if (role) localStorage.setItem('role', role);
      if (userId) localStorage.setItem('userId', userId);

      const userData: AuthUser = {
        accessToken,
        userId,
        role,
        login,
        ...(payload?.user || {}),
      };
      localStorage.setItem('user', JSON.stringify(userData));
      setUser(userData);

      // 3. Determine redirect URL based on role
      const redirectUrl = getRedirectPathByRole(role);

      // 4. Navigate to role-specific dashboard
      // Using window.location.href guarantees a clean top-level navigation so
      // Next.js middleware immediately receives the fresh cookies on the initial request
      window.location.href = redirectUrl;
    } catch (error) {
      console.error('Login failed:', error);
      throw error;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = async () => {
    setIsLoading(true);
    try {
      await authAPI.logout().catch(() => {});
    } catch (error) {
      console.error('Logout error:', error);
    } finally {
      // Clear cookies
      removeCookie('accessToken');
      removeCookie('role');
      removeCookie('userId');

      // Clear localStorage
      localStorage.removeItem('accessToken');
      localStorage.removeItem('role');
      localStorage.removeItem('userId');
      localStorage.removeItem('user');

      setUser(null);
      setIsLoading(false);
      window.location.href = '/sign-in';
    }
  };

  const refreshUser = async () => {
    try {
      const response: any = await apiClient.get('/users/profile');
      const profileData = response?.data || response;
      if (profileData) {
        setUser((prev) => {
          const updated: AuthUser = {
            ...prev,
            ...profileData,
            role: profileData.role || prev?.role || '',
            userId: profileData.id || profileData.userId || prev?.userId || '',
            login: profileData.login || prev?.login || '',
          };
          localStorage.setItem('user', JSON.stringify(updated));
          return updated;
        });
      }
    } catch (error) {
      console.error('Failed to refresh user:', error);
    }
  };

  const value: AuthContextType = {
    user,
    isLoading,
    isAuthenticated: !!user,
    login,
    logout,
    setUser,
    refreshUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

