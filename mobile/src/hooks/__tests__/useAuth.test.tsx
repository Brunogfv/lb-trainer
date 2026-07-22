import { renderHook, waitFor } from '@testing-library/react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useLogin, useRegister, useProfile } from '@/hooks/useAuth'
import { useAuthStore } from '@/stores/authStore'
import { authService } from '@/services/auth.service'
import type { ReactNode } from 'react'

const mockUser = { id: '1', name: 'Test', email: 'test@test.com', role: 'TRAINER', createdAt: '', updatedAt: '' }

const mockAuthResponse = {
  data: {
    success: true,
    data: {
      user: mockUser,
      token: 'access-token',
      refreshToken: 'refresh-token',
    },
    timestamp: '',
  },
}

const mockProfileResponse = {
  data: {
    success: true,
    data: mockUser,
    timestamp: '',
  },
}

jest.mock('@/services/auth.service')

function createWrapper() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

beforeEach(() => {
  jest.clearAllMocks()
  useAuthStore.setState({ user: null, token: null, refreshToken: null, isAuthenticated: false })
})

describe('useLogin', () => {
  it('should call authService.login and update store on success', async () => {
    ;(authService.login as jest.Mock).mockResolvedValue(mockAuthResponse)
    const { result } = renderHook(() => useLogin(), { wrapper: createWrapper() })

    result.current.mutate({ email: 'test@test.com', password: '123' })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(authService.login).toHaveBeenCalledWith({ email: 'test@test.com', password: '123' })
    const state = useAuthStore.getState()
    expect(state.isAuthenticated).toBe(true)
    expect(state.user?.name).toBe('Test')
  })
})

describe('useRegister', () => {
  it('should call authService.register on success', async () => {
    ;(authService.register as jest.Mock).mockResolvedValue(mockAuthResponse)
    const { result } = renderHook(() => useRegister(), { wrapper: createWrapper() })

    result.current.mutate({ name: 'Test', email: 'test@test.com', password: '123', role: 'TRAINER' as any })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(authService.register).toHaveBeenCalled()
  })
})

describe('useProfile', () => {
  it('should fetch profile when token exists', async () => {
    useAuthStore.setState({ token: 'access-token', isAuthenticated: true })
    ;(authService.getProfile as jest.Mock).mockResolvedValue(mockProfileResponse)

    const { result } = renderHook(() => useProfile(), { wrapper: createWrapper() })

    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(authService.getProfile).toHaveBeenCalled()
    expect(useAuthStore.getState().user?.name).toBe('Test')
  })

  it('should not fetch profile when token is missing', () => {
    const { result } = renderHook(() => useProfile(), { wrapper: createWrapper() })
    expect(result.current.isPending).toBe(true)
  })
})
