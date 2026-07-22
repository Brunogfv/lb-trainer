import { create } from 'zustand'
import type { User, AuthTokens } from '@/types'

interface AuthState {
  user: User | null
  tokens: AuthTokens | null
  isAuthenticated: boolean
  isLoading: boolean
  setUser: (user: User | null) => void
  setTokens: (tokens: AuthTokens | null) => void
  setLoading: (loading: boolean) => void
  logout: () => void
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  tokens: null,
  isAuthenticated: false,
  isLoading: true,
  setUser: (user) =>
    set({ user, isAuthenticated: !!user }),
  setTokens: (tokens) =>
    set({ tokens }),
  setLoading: (isLoading) =>
    set({ isLoading }),
  logout: () =>
    set({ user: null, tokens: null, isAuthenticated: false }),
}))
