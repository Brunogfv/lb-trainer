import { describe, it, expect, vi, beforeEach } from 'vitest'
import { renderHook, waitFor } from '@testing-library/react'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useWorkoutPlans, useWorkoutPlan, useCreateWorkoutPlan, useUpdateWorkoutPlan, useDeleteWorkoutPlan } from '@/hooks/useWorkoutPlans'
import { workoutService } from '@/services/workout.service'
import type { ApiResponse, PagedResponse, WorkoutPlan } from '@/types'

const mockPlan: WorkoutPlan = {
  id: '1', name: 'Plan A', status: 'ACTIVE' as any, difficulty: 'INTERMEDIATE' as any,
  trainerId: 't1', days: [], createdAt: '', updatedAt: '',
}

const mockPaged: ApiResponse<PagedResponse<WorkoutPlan>> = {
  success: true,
  data: { content: [mockPlan], totalElements: 1, totalPages: 1, size: 10, number: 0, first: true, last: true },
}

const mockSingle: ApiResponse<WorkoutPlan> = { success: true, data: mockPlan }

vi.mock('@/services/workout.service')

function createWrapper() {
  const qc = new QueryClient({ defaultOptions: { queries: { retry: false } } })
  return ({ children }: { children: React.ReactNode }) => <QueryClientProvider client={qc}>{children}</QueryClientProvider>
}

beforeEach(() => { vi.clearAllMocks() })

describe('useWorkoutPlans', () => {
  it('should fetch plans list', async () => {
    vi.mocked(workoutService.list).mockResolvedValue(mockPaged)
    const { result } = renderHook(() => useWorkoutPlans(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockPaged)
  })
})

describe('useWorkoutPlan', () => {
  it('should fetch single plan', async () => {
    vi.mocked(workoutService.getById).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useWorkoutPlan('1'), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockSingle)
  })
})

describe('useCreateWorkoutPlan', () => {
  it('should call create mutation', async () => {
    vi.mocked(workoutService.create).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useCreateWorkoutPlan(), { wrapper: createWrapper() })
    result.current.mutate({ name: 'Plan A', status: 'ACTIVE' as any, difficulty: 'INTERMEDIATE' as any, days: [] })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(workoutService.create).toHaveBeenCalled()
  })
})

describe('useUpdateWorkoutPlan', () => {
  it('should call update mutation', async () => {
    vi.mocked(workoutService.update).mockResolvedValue(mockSingle)
    const { result } = renderHook(() => useUpdateWorkoutPlan('1'), { wrapper: createWrapper() })
    result.current.mutate({ name: 'Plan A Updated' })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(workoutService.update).toHaveBeenCalledWith('1', { name: 'Plan A Updated' })
  })
})

describe('useDeleteWorkoutPlan', () => {
  it('should call delete mutation', async () => {
    vi.mocked(workoutService.delete).mockResolvedValue({ success: true, data: undefined })
    const { result } = renderHook(() => useDeleteWorkoutPlan(), { wrapper: createWrapper() })
    result.current.mutate('1')
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(workoutService.delete).toHaveBeenCalledWith('1')
  })
})
