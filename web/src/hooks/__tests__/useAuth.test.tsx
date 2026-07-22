import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useLogin, useRegister, useLogout } from '@/hooks/useAuth'
import { useAuthStore } from '@/stores/authStore'
import { authService } from '@/services/auth.service'
import type { ApiResponse, AuthResponse } from '@/types'

const mockAuthResponse: ApiResponse<AuthResponse> = {
  success: true,
  data: {
    token: 'access-token',
    refreshToken: 'refresh-token',
    expiresIn: 3600,
    user: { id: '1', name: 'Test', email: 'test@test.com', role: 'TRAINER' as any, createdAt: '', updatedAt: '' },
  },
}

vi.mock('@/services/auth.service')

function createWrapper() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: React.ReactNode }) => (
    <QueryClientProvider client={queryClient}>
      <MemoryRouter initialEntries={['/login']}>{children}</MemoryRouter>
    </QueryClientProvider>
  )
}

beforeEach(() => {
  vi.clearAllMocks()
  localStorage.clear()
  useAuthStore.setState({ user: null, tokens: null, isAuthenticated: false, isLoading: false })
})

describe('useLogin', () => {
  it('should call authService.login and update store on success', async () => {
    vi.mocked(authService.login).mockResolvedValue(mockAuthResponse)
    const { result } = renderHook(() => useLogin(), { wrapper: createWrapper() })

    result.current.mutate({ email: 'test@test.com', password: '123' })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(authService.login).toHaveBeenCalledWith({ email: 'test@test.com', password: '123' })
    const state = useAuthStore.getState()
    expect(state.isAuthenticated).toBe(true)
    expect(state.user?.name).toBe('Test')
    expect(localStorage.getItem('auth_tokens')).toContain('access-token')
  })
})

describe('useRegister', () => {
  it('should call authService.register and update store on success', async () => {
    vi.mocked(authService.register).mockResolvedValue(mockAuthResponse)
    const { result } = renderHook(() => useRegister(), { wrapper: createWrapper() })

    result.current.mutate({ name: 'Test', email: 'test@test.com', password: '123', role: 'TRAINER' as any })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(authService.register).toHaveBeenCalled()
    const state = useAuthStore.getState()
    expect(state.isAuthenticated).toBe(true)
  })
})

describe('useLogout', () => {
  it('should clear localStorage and store', () => {
    localStorage.setItem('auth_tokens', 'test')
    useAuthStore.getState().setUser({ id: '1', name: 'Test', email: 't@t.com', role: 'TRAINER' as any, createdAt: '', updatedAt: '' })

    const { result } = renderHook(() => useLogout(), { wrapper: createWrapper() })
    result.current()

    expect(localStorage.getItem('auth_tokens')).toBeNull()
    expect(useAuthStore.getState().isAuthenticated).toBe(false)
  })
})
