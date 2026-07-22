import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useExercises, useExercise, useCreateExercise, useUpdateExercise, useDeleteExercise } from '@/hooks/useExercises'
import { exerciseService } from '@/services/exercise.service'
import type { ApiResponse, PagedResponse, Exercise } from '@/types'

const mockExercise: Exercise = {
  id: '1', name: 'Supino', muscleGroup: 'CHEST' as any, equipment: 'BARBELL' as any,
  difficulty: 'INTERMEDIATE' as any, trainerId: 't1', createdAt: '', updatedAt: '',
}

const mockPaged: ApiResponse<PagedResponse<Exercise>> = {
  success: true,
  data: { content: [mockExercise], totalElements: 1, totalPages: 1, size: 10, number: 0, first: true, last: true },
}

const mockSingle: ApiResponse<Exercise> = { success: true, data: mockExercise }

vi.mock('@/services/exercise.service')

function createWrapper() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: React.ReactNode }) => <QueryClientProvider client={qc}>{children}</QueryClientProvider>
}

beforeEach(() => { vi.clearAllMocks() })

describe('useExercises', () => {
  it('should fetch exercises list', async () => {
    vi.mocked(exerciseService.list).mockResolvedValue(mockPaged)
    const { result } = renderHook(() => useExercises(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockPaged)
  })
})

describe('useExercise', () => {
  it('should fetch single exercise', async () => {
    vi.mocked(exerciseService.getById).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useExercise('1'), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockSingle)
  })
})

describe('useCreateExercise', () => {
  it('should call create mutation', async () => {
    vi.mocked(exerciseService.create).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useCreateExercise(), { wrapper: createWrapper() })
    result.current.mutate({ name: 'Supino', muscleGroup: 'CHEST' as any, equipment: 'BARBELL' as any, difficulty: 'INTERMEDIATE' as any })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(exerciseService.create).toHaveBeenCalled()
  })
})

describe('useUpdateExercise', () => {
  it('should call update mutation', async () => {
    vi.mocked(exerciseService.update).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useUpdateExercise('1'), { wrapper: createWrapper() })
    result.current.mutate({ name: 'Supino Inclinado' })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(exerciseService.update).toHaveBeenCalledWith('1', { name: 'Supino Inclinado' })
  })
})

describe('useDeleteExercise', () => {
  it('should call delete mutation', async () => {
    vi.mocked(exerciseService.delete).mockResolvedValue({ success: true, data: undefined })
    const { result } = renderHook(() => useDeleteExercise(), { wrapper: createWrapper() })
    result.current.mutate('1')
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(exerciseService.delete).toHaveBeenCalledWith('1')
  })
})
