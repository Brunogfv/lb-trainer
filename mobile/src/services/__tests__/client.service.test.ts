import { clientService } from '@/services/client.service'
import api from '@/services/api'

jest.mock('@/services/api')
const mockedApi = api as jest.Mocked<typeof api>

describe('clientService', () => {
  beforeEach(() => { jest.clearAllMocks() })

  it('list calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await clientService.list({ page: 0, size: 10, search: 'joao' })
    expect(mockedApi.get).toHaveBeenCalledWith('/clients', { params: { page: 0, size: 10, search: 'joao' } })
  })

  it('list calls endpoint without params', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await clientService.list()
    expect(mockedApi.get).toHaveBeenCalledWith('/clients', { params: undefined })
  })

  it('getById calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await clientService.getById('1')
    expect(mockedApi.get).toHaveBeenCalledWith('/clients/1')
  })

  it('create calls correct endpoint', async () => {
    mockedApi.post.mockResolvedValue({ data: {} })
    const data = { name: 'João', email: 'joao@test.com', phone: '', goal: 'MUSCLE_GAIN' as any, status: 'ACTIVE' as any }
    await clientService.create(data)
    expect(mockedApi.post).toHaveBeenCalledWith('/clients', data)
  })

  it('update calls correct endpoint', async () => {
    mockedApi.put.mockResolvedValue({ data: {} })
    await clientService.update('1', { name: 'João Updated' })
    expect(mockedApi.put).toHaveBeenCalledWith('/clients/1', { name: 'João Updated' })
  })

  it('delete calls correct endpoint', async () => {
    mockedApi.delete.mockResolvedValue({ data: {} })
    await clientService.delete('1')
    expect(mockedApi.delete).toHaveBeenCalledWith('/clients/1')
  })
})
