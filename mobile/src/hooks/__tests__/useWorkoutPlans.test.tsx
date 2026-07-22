import { renderHook, waitFor } from '@testing-library/react-native'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { useWorkoutPlans, useWorkoutPlanDetail, useStartSession, useSessionDetail, useLogSet, useCompleteSession } from '@/hooks/useWorkoutPlans'
import { workoutService } from '@/services/workout.service'
import { useWorkoutSessionStore } from '@/stores/workoutSessionStore'
import type { ReactNode } from 'react'

const mockPlan = { id: '1', name: 'Plan A', startDate: '2024-01-01', days: [] }
const mockPaged = { success: true, data: { content: [mockPlan], totalElements: 1, totalPages: 1, size: 20, number: 0, first: true, last: true }, timestamp: '' }
const mockSingle = { success: true, data: mockPlan, timestamp: '' }
const mockSessionResponse = { success: true, data: { id: 'session-1', startTime: '2024-01-01T00:00:00Z', status: 'IN_PROGRESS', sets: [] }, timestamp: '' }

jest.mock('@/services/workout.service')

function createWrapper() {
  const queryClient = new QueryClient({ defaultOptions: { queries: { retry: false }, mutations: { retry: false } } })
  return ({ children }: { children: ReactNode }) => (
    <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
  )
}

beforeEach(() => {
  jest.clearAllMocks()
  useWorkoutSessionStore.setState({ sessionId: null, sets: [], startTime: null })
})

describe('useWorkoutPlans', () => {
  it('should fetch plans list', async () => {
    ;(workoutService.getPlans as jest.Mock).mockResolvedValue({ data: mockPaged })
    const { result } = renderHook(() => useWorkoutPlans(), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockPaged)
  })
})

describe('useWorkoutPlanDetail', () => {
  it('should fetch plan detail', async () => {
    ;(workoutService.getPlan as jest.Mock).mockResolvedValue({ data: mockSingle })
    const { result } = renderHook(() => useWorkoutPlanDetail('1'), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockSingle)
  })

  it('should not fetch when id is empty', () => {
    const { result } = renderHook(() => useWorkoutPlanDetail(''), { wrapper: createWrapper() })
    expect(result.current.isPending).toBe(true)
  })
})

describe('useStartSession', () => {
  it('should start session and update store', async () => {
    ;(workoutService.startSession as jest.Mock).mockResolvedValue({ data: mockSessionResponse })
    const { result } = renderHook(() => useStartSession(), { wrapper: createWrapper() })

    result.current.mutate('day-1')
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(workoutService.startSession).toHaveBeenCalledWith('day-1')
    expect(useWorkoutSessionStore.getState().sessionId).toBe('session-1')
  })
})

describe('useSessionDetail', () => {
  it('should fetch session detail', async () => {
    ;(workoutService.getSession as jest.Mock).mockResolvedValue({ data: mockSessionResponse })
    const { result } = renderHook(() => useSessionDetail('session-1'), { wrapper: createWrapper() })
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(result.current.data).toEqual(mockSessionResponse)
  })
})

describe('useLogSet', () => {
  it('should log a set', async () => {
    ;(workoutService.logSet as jest.Mock).mockResolvedValue({ data: { success: true, data: {}, timestamp: '' } })
    const { result } = renderHook(() => useLogSet(), { wrapper: createWrapper() })

    const setData = { sessionId: 's1', data: { exerciseSet: { exerciseId: 'e1', weight: 50, reps: 10, setNumber: 1 } } }
    result.current.mutate(setData)
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(workoutService.logSet).toHaveBeenCalledWith('s1', setData.data)
  })
})

describe('useCompleteSession', () => {
  it('should complete session', async () => {
    ;(workoutService.completeSession as jest.Mock).mockResolvedValue({ data: { success: true, data: {}, timestamp: '' } })
    const { result } = renderHook(() => useCompleteSession(), { wrapper: createWrapper() })

    result.current.mutate('session-1')
    await waitFor(() => expect(result.current.isSuccess).toBe(true))
    expect(workoutService.completeSession).toHaveBeenCalledWith('session-1')
  })
})
