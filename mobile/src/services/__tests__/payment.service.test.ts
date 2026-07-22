import { paymentService } from '@/services/payment.service'
import api from '@/services/api'

jest.mock('@/services/api')
const mockedApi = api as jest.Mocked<typeof api>

describe('paymentService', () => {
  beforeEach(() => { jest.clearAllMocks() })

  it('list calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await paymentService.list({ page: 0, size: 10, status: 'PENDING' })
    expect(mockedApi.get).toHaveBeenCalledWith('/payments', { params: { page: 0, size: 10, status: 'PENDING' } })
  })

  it('list calls without params', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await paymentService.list()
    expect(mockedApi.get).toHaveBeenCalledWith('/payments', { params: undefined })
  })

  it('getById calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await paymentService.getById('1')
    expect(mockedApi.get).toHaveBeenCalledWith('/payments/1')
  })

  it('markAsPaid calls correct endpoint', async () => {
    mockedApi.put.mockResolvedValue({ data: {} })
    await paymentService.markAsPaid('1', '2024-06-15')
    expect(mockedApi.put).toHaveBeenCalledWith('/payments/1/pay', { paidDate: '2024-06-15' })
  })

  it('markAsPaid calls without paidDate', async () => {
    mockedApi.put.mockResolvedValue({ data: {} })
    await paymentService.markAsPaid('1')
    expect(mockedApi.put).toHaveBeenCalledWith('/payments/1/pay', { paidDate: undefined })
  })
})
