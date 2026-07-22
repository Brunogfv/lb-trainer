import { create } from 'zustand';
import { User } from '@/types/auth';

interface AuthState {
  user: User | null;
  token: string | null;
  refreshToken: string | null;
  isAuthenticated: boolean;
  login: (user: User, token: string, refreshToken: string) => void;
  logout: () => void;
  setTokens: (token: string, refreshToken: string) => void;
  setUser: (user: User) => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  token: null,
  refreshToken: null,
  isAuthenticated: false,

  login: (user, token, refreshToken) =>
    set({ user, token, refreshToken, isAuthenticated: true }),

  logout: () =>
    set({ user: null, token: null, refreshToken: null, isAuthenticated: false }),

  setTokens: (token, refreshToken) =>
    set({ token, refreshToken }),

  setUser: (user) =>
    set({ user }),
}));
