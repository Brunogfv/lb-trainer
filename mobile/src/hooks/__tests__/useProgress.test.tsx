import { renderHook, waitFor } from '@testing-library/react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useProgressTimeline, useLogProgress } from '@/hooks/useProgress'
import { progressService } from '@/services/progress.service'
import type { ReactNode } from 'react'

const mockProgressData = {
  success: true,
  data: { id: '1', clientId: 'c1', weight: 80, recordedAt: '2024-01-01', createdAt: '' },
  timestamp: '',
}

jest.mock('@/services/progress.service')

function createWrapper() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

beforeEach(() => { jest.clearAllMocks() })

describe('useProgressTimeline', () => {
  it('should fetch progress timeline', async () => {
    ;(progressService.getProgress as jest.Mock).mockResolvedValue({ data: mockProgressData })
    const { result } = renderHook(() => useProgressTimeline('c1'), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(progressService.getProgress).toHaveBeenCalledWith('c1', undefined, undefined)
    expect(result.current.data).toEqual(mockProgressData)
  })

  it('should not fetch when clientId is missing', () => {
    const { result } = renderHook(() => useProgressTimeline(), { wrapper: createWrapper() })
    expect(result.current.isPending).toBe(true)
  })
})

describe('useLogProgress', () => {
  it('should log progress', async () => {
    ;(progressService.logProgress as jest.Mock).mockResolvedValue({ data: mockProgressData })
    const { result } = renderHook(() => useLogProgress(), { wrapper: createWrapper() })

    result.current.mutate({ weight: 80, date: '2024-01-01' })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(progressService.logProgress).toHaveBeenCalledWith({ weight: 80, date: '2024-01-01' })
  })
})
