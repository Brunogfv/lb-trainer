import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { usePayments, useCreatePayment, useMarkPaymentAsPaid, useDeletePayment } from '@/hooks/usePayments'
import { paymentService } from '@/services/payment.service'
import type { ApiResponse, PagedResponse, Payment } from '@/types'

const mockPayment: Payment = {
  id: '1', clientId: 'c1', amount: 150, dueDate: '2024-06-01', status: 'PENDING' as any,
  createdAt: '', updatedAt: '',
}

const mockPaged: ApiResponse<PagedResponse<Payment>> = {
  success: true,
  data: { content: [mockPayment], totalElements: 1, totalPages: 1, size: 10, number: 0, first: true, last: true },
}

const mockSingle: ApiResponse<Payment> = { success: true, data: mockPayment }

vi.mock('@/services/payment.service')

function createWrapper() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: React.ReactNode }) => <QueryClientProvider client={qc}>{children}</QueryClientProvider>
}

beforeEach(() => { vi.clearAllMocks() })

describe('usePayments', () => {
  it('should fetch payments list', async () => {
    vi.mocked(paymentService.list).mockResolvedValue(mockPaged)
    const { result } = renderHook(() => usePayments(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockPaged)
  })
})

describe('useCreatePayment', () => {
  it('should call create mutation', async () => {
    vi.mocked(paymentService.create).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useCreatePayment(), { wrapper: createWrapper() })
    result.current.mutate({ clientId: 'c1', amount: 150, dueDate: '2024-06-01' })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(paymentService.create).toHaveBeenCalled()
  })
})

describe('useMarkPaymentAsPaid', () => {
  it('should call markAsPaid mutation', async () => {
    vi.mocked(paymentService.markAsPaid).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useMarkPaymentAsPaid(), { wrapper: createWrapper() })
    result.current.mutate({ id: '1', paidDate: '2024-06-15' })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(paymentService.markAsPaid).toHaveBeenCalledWith('1', '2024-06-15')
  })
})

describe('useDeletePayment', () => {
  it('should call delete mutation', async () => {
    vi.mocked(paymentService.delete).mockResolvedValue({ success: true, data: undefined })
    const { result } = renderHook(() => useDeletePayment(), { wrapper: createWrapper() })
    result.current.mutate('1')
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(paymentService.delete).toHaveBeenCalledWith('1')
  })
})
