import { progressService } from '@/services/progress.service'
import api from '@/services/api'

jest.mock('@/services/api')
const mockedApi = api as jest.Mocked<typeof api>

describe('progressService', () => {
  beforeEach(() => { jest.clearAllMocks() })

  it('getProgress calls correct endpoint with params', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await progressService.getProgress('c1', '2024-01-01', '2024-06-01')
    expect(mockedApi.get).toHaveBeenCalledWith('/progress', { params: { clientId: 'c1', startDate: '2024-01-01', endDate: '2024-06-01' } })
  })

  it('getProgress calls without optional params', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await progressService.getProgress('c1')
    expect(mockedApi.get).toHaveBeenCalledWith('/progress', { params: { clientId: 'c1' } })
  })

  it('logProgress calls correct endpoint', async () => {
    mockedApi.post.mockResolvedValue({ data: {} })
    const data = { weight: 80, date: '2024-01-01' }
    await progressService.logProgress(data)
    expect(mockedApi.post).toHaveBeenCalledWith('/progress', data)
  })

  it('logProgress calls with measurements', async () => {
    mockedApi.post.mockResolvedValue({ data: {} })
    const data = { weight: 80, date: '2024-01-01', notes: 'good', measurements: [{ type: 'waist', value: 85, unit: 'cm' }] }
    await progressService.logProgress(data)
    expect(mockedApi.post).toHaveBeenCalledWith('/progress', data)
  })
})
