import { describe, it, expect, beforeEach } from 'vitest'
import { useAuthStore } from '@/stores/authStore'
import type { User } from '@/types'

const mockUser: User = {
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  role: 'TRAINER' as any,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
}

const mockTokens = { accessToken: 'access', refreshToken: 'refresh' }

beforeEach(() => {
  useAuthStore.setState({
    user: null,
    tokens: null,
    isAuthenticated: false,
    isLoading: true,
  })
})

describe('authStore', () => {
  it('should start with initial state', () => {
    const state = useAuthStore.getState()
    expect(state.user).toBeNull()
    expect(state.tokens).toBeNull()
    expect(state.isAuthenticated).toBe(false)
    expect(state.isLoading).toBe(true)
  })

  it('should update user and set authenticated', () => {
    useAuthStore.getState().setUser(mockUser)
    const state = useAuthStore.getState()
    expect(state.user).toEqual(mockUser)
    expect(state.isAuthenticated).toBe(true)
  })

  it('should set user to null and unauthenticate', () => {
    useAuthStore.getState().setUser(mockUser)
    useAuthStore.getState().setUser(null)
    const state = useAuthStore.getState()
    expect(state.user).toBeNull()
    expect(state.isAuthenticated).toBe(false)
  })

  it('should update tokens', () => {
    useAuthStore.getState().setTokens(mockTokens)
    const state = useAuthStore.getState()
    expect(state.tokens).toEqual(mockTokens)
  })

  it('should set tokens to null', () => {
    useAuthStore.getState().setTokens(mockTokens)
    useAuthStore.getState().setTokens(null)
    const state = useAuthStore.getState()
    expect(state.tokens).toBeNull()
  })

  it('should update loading state', () => {
    useAuthStore.getState().setLoading(false)
    expect(useAuthStore.getState().isLoading).toBe(false)
    useAuthStore.getState().setLoading(true)
    expect(useAuthStore.getState().isLoading).toBe(true)
  })

  it('should clear all state on logout', () => {
    useAuthStore.getState().setUser(mockUser)
    useAuthStore.getState().setTokens(mockTokens)
    useAuthStore.getState().logout()
    const state = useAuthStore.getState()
    expect(state.user).toBeNull()
    expect(state.tokens).toBeNull()
    expect(state.isAuthenticated).toBe(false)
  })
})
