import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useClientProgress, useCreateProgress, useDeleteProgress } from '@/hooks/useProgress'
import { progressService } from '@/services/progress.service'
import type { ApiResponse, PagedResponse, Progress } from '@/types'

const mockProgress: Progress = {
  id: '1', clientId: 'c1', weight: 80, recordedAt: '2024-06-01', createdAt: '',
}

const mockPaged: ApiResponse<PagedResponse<Progress>> = {
  success: true,
  data: { content: [mockProgress], totalElements: 1, totalPages: 1, size: 10, number: 0, first: true, last: true },
}

const mockSingle: ApiResponse<Progress> = { success: true, data: mockProgress }

vi.mock('@/services/progress.service')

function createWrapper() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: React.ReactNode }) => <QueryClientProvider client={qc}>{children}</QueryClientProvider>
}

beforeEach(() => { vi.clearAllMocks() })

describe('useClientProgress', () => {
  it('should fetch progress list by client', async () => {
    vi.mocked(progressService.listByClient).mockResolvedValue(mockPaged)
    const { result } = renderHook(() => useClientProgress('c1'), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockPaged)
  })
})

describe('useCreateProgress', () => {
  it('should call create mutation', async () => {
    vi.mocked(progressService.create).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useCreateProgress(), { wrapper: createWrapper() })
    result.current.mutate({ recordedAt: '2024-06-01' })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(progressService.create).toHaveBeenCalled()
  })
})

describe('useDeleteProgress', () => {
  it('should call delete mutation', async () => {
    vi.mocked(progressService.delete).mockResolvedValue({ success: true, data: undefined })
    const { result } = renderHook(() => useDeleteProgress(), { wrapper: createWrapper() })
    result.current.mutate('1')
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(progressService.delete).toHaveBeenCalledWith('1')
  })
})
