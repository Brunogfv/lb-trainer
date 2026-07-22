import { renderHook, waitFor } from '@testing-library/react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useClients, useClient, useCreateClient, useUpdateClient } from '@/hooks/useClients'
import api from '@/services/api'
import type { ReactNode } from 'react'

const mockClient = {
  id: '1', name: 'João', email: 'joao@test.com', phone: '', goal: 'MUSCLE_GAIN' as any,
  status: 'ACTIVE' as any, trainerId: 't1', createdAt: '', updatedAt: '',
}

const mockPaged = { success: true, data: { content: [mockClient], totalElements: 1, totalPages: 1, size: 20, number: 0, first: true, last: true }, timestamp: '' }

const mockSingle = { success: true, data: mockClient, timestamp: '' }

jest.mock('@/services/api')
const mockedApi = api as jest.Mocked<typeof api>

function createWrapper() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

beforeEach(() => { jest.clearAllMocks() })

describe('useClients', () => {
  it('should fetch clients list', async () => {
    mockedApi.get.mockResolvedValue({ data: mockPaged })
    const { result } = renderHook(() => useClients(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockPaged)
  })
})

describe('useClient', () => {
  it('should fetch single client', async () => {
    mockedApi.get.mockResolvedValue({ data: mockSingle })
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
    mockedApi.post.mockResolvedValue({ data: mockSingle })
    const { result } = renderHook(() => useCreateClient(), { wrapper: createWrapper() })
    result.current.mutate({ name: 'João', email: 'joao@test.com', phone: '', goal: 'MUSCLE_GAIN' as any, status: 'ACTIVE' as any })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(mockedApi.post).toHaveBeenCalled()
  })
})

describe('useUpdateClient', () => {
  it('should call update mutation', async () => {
    mockedApi.put.mockResolvedValue({ data: mockSingle })
    const { result } = renderHook(() => useUpdateClient(), { wrapper: createWrapper() })
    result.current.mutate({ id: '1', data: { name: 'João Updated' } })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(mockedApi.put).toHaveBeenCalledWith(expect.any(String), { name: 'João Updated' })
  })
})
