import { renderHook, waitFor } from '@testing-library/react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useExercises, useExercise } from '@/hooks/useExercises'
import { exerciseService } from '@/services/exercise.service'
import type { ReactNode } from 'react'

const mockExercise = {
  id: '1', name: 'Supino', muscleGroup: 'CHEST', equipment: 'BARBELL', difficulty: 'INTERMEDIATE',
}

const mockPaged = { success: true, data: { content: [mockExercise], totalElements: 1, totalPages: 1, size: 20, number: 0, first: true, last: true }, timestamp: '' }

const mockSingle = { success: true, data: mockExercise, timestamp: '' }

jest.mock('@/services/exercise.service')

function createWrapper() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

beforeEach(() => { jest.clearAllMocks() })

describe('useExercises', () => {
  it('should fetch exercises list', async () => {
    ;(exerciseService.getExercises as jest.Mock).mockResolvedValue({ data: mockPaged })
    const { result } = renderHook(() => useExercises(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockPaged)
  })

  it('should fetch with filters', async () => {
    ;(exerciseService.getExercises as jest.Mock).mockResolvedValue({ data: mockPaged })
    const { result } = renderHook(() => useExercises({ muscleGroup: 'CHEST' }), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(exerciseService.getExercises).toHaveBeenCalledWith({ muscleGroup: 'CHEST' })
  })
})

describe('useExercise', () => {
  it('should fetch single exercise', async () => {
    ;(exerciseService.getExercise as jest.Mock).mockResolvedValue({ data: mockSingle })
    const { result } = renderHook(() => useExercise('1'), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockSingle)
  })

  it('should not fetch when id is empty', () => {
    const { result } = renderHook(() => useExercise(''), { wrapper: createWrapper() })
    expect(result.current.isPending).toBe(true)
  })
})
