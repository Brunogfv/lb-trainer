import { authService } from '@/services/auth.service'
import api from '@/services/api'

jest.mock('@/services/api')
const mockedApi = api as jest.Mocked<typeof api>

describe('authService', () => {
  beforeEach(() => { jest.clearAllMocks() })

  it('login calls correct endpoint', async () => {
    mockedApi.post.mockResolvedValue({ data: {} })
    await authService.login({ email: 'test@test.com', password: '123' })
    expect(mockedApi.post).toHaveBeenCalledWith('/auth/login', { email: 'test@test.com', password: '123' })
  })

  it('register calls correct endpoint', async () => {
    mockedApi.post.mockResolvedValue({ data: {} })
    await authService.register({ name: 'Test', email: 'test@test.com', password: '123', role: 'TRAINER' })
    expect(mockedApi.post).toHaveBeenCalledWith('/auth/register', { name: 'Test', email: 'test@test.com', password: '123', role: 'TRAINER' })
  })

  it('refreshToken calls correct endpoint', async () => {
    mockedApi.post.mockResolvedValue({ data: {} })
    await authService.refreshToken('refresh-token')
    expect(mockedApi.post).toHaveBeenCalledWith('/auth/refresh', { refreshToken: 'refresh-token' })
  })

  it('getProfile calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await authService.getProfile()
    expect(mockedApi.get).toHaveBeenCalledWith('/clients/me')
  })
})
