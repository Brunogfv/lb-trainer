import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useClients, useClient, useCreateClient, useUpdateClient, useDeleteClient } from '@/hooks/useClients'
import { clientService } from '@/services/client.service'
import type { ApiResponse, PagedResponse, Client } from '@/types'

const mockClient: Client = {
  id: '1', name: 'João', email: 'joao@test.com', status: 'ACTIVE' as any,
  goal: 'MUSCLE_GAIN' as any, trainerId: 't1', createdAt: '', updatedAt: '',
}

const mockPaged: ApiResponse<PagedResponse<Client>> = {
  success: true,
  data: { content: [mockClient], totalElements: 1, totalPages: 1, size: 10, number: 0, first: true, last: true },
}

const mockSingle: ApiResponse<Client> = { success: true, data: mockClient }

vi.mock('@/services/client.service')

function createWrapper() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: React.ReactNode }) => <QueryClientProvider client={qc}>{children}</QueryClientProvider>
}

beforeEach(() => { vi.clearAllMocks() })

describe('useClients', () => {
  it('should fetch clients list', async () => {
    vi.mocked(clientService.list).mockResolvedValue(mockPaged)
    const { result } = renderHook(() => useClients(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockPaged)
  })
})

describe('useClient', () => {
  it('should fetch single client', async () => {
    vi.mocked(clientService.getById).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useClient('1'), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockSingle)
  })

  it('should not fetch when id is empty', () => {
    const { result } = renderHook(() => useClient(''), { wrapper: createWrapper() })
    expect(result.current.isPending).toBe(true)
  })
})

describe('useCreateClient', () => {
  it('should call create mutation', async () => {
    vi.mocked(clientService.create).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useCreateClient(), { wrapper: createWrapper() })
    result.current.mutate({ name: 'João', email: 'joao@test.com', status: 'ACTIVE' as any, goal: 'MUSCLE_GAIN' as any })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(clientService.create).toHaveBeenCalled()
  })
})

describe('useUpdateClient', () => {
  it('should call update mutation', async () => {
    vi.mocked(clientService.update).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useUpdateClient('1'), { wrapper: createWrapper() })
    result.current.mutate({ name: 'João Updated' })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(clientService.update).toHaveBeenCalledWith('1', { name: 'João Updated' })
  })
})

describe('useDeleteClient', () => {
  it('should call delete mutation', async () => {
    vi.mocked(clientService.delete).mockResolvedValue({ success: true, data: undefined })
    const { result } = renderHook(() => useDeleteClient(), { wrapper: createWrapper() })
    result.current.mutate('1')
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(clientService.delete).toHaveBeenCalledWith('1')
  })
})
