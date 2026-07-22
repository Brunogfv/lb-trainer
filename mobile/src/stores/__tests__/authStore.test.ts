import { useAuthStore } from '@/stores/authStore'

const mockUser = {
  id: '1',
  name: 'Test User',
  email: 'test@example.com',
  role: 'TRAINER' as const,
  createdAt: '2024-01-01T00:00:00Z',
  updatedAt: '2024-01-01T00:00:00Z',
}

beforeEach(() => {
  useAuthStore.setState({
    user: null,
    token: null,
    refreshToken: null,
    isAuthenticated: false,
  })
})

describe('authStore', () => {
  it('should start with initial state', () => {
    const state = useAuthStore.getState()
    expect(state.user).toBeNull()
    expect(state.token).toBeNull()
    expect(state.refreshToken).toBeNull()
    expect(state.isAuthenticated).toBe(false)
  })

  it('should set user and tokens on login', () => {
    useAuthStore.getState().login(mockUser, 'access-token', 'refresh-token')
    const state = useAuthStore.getState()
    expect(state.user).toEqual(mockUser)
    expect(state.token).toBe('access-token')
    expect(state.refreshToken).toBe('refresh-token')
    expect(state.isAuthenticated).toBe(true)
  })

  it('should clear state on logout', () => {
    useAuthStore.getState().login(mockUser, 'access-token', 'refresh-token')
    useAuthStore.getState().logout()
    const state = useAuthStore.getState()
    expect(state.user).toBeNull()
    expect(state.token).toBeNull()
    expect(state.refreshToken).toBeNull()
    expect(state.isAuthenticated).toBe(false)
  })

  it('should update tokens', () => {
    useAuthStore.getState().setTokens('new-access', 'new-refresh')
    const state = useAuthStore.getState()
    expect(state.token).toBe('new-access')
    expect(state.refreshToken).toBe('new-refresh')
  })

  it('should update user', () => {
    useAuthStore.getState().setUser(mockUser)
    expect(useAuthStore.getState().user).toEqual(mockUser)
  })
})
