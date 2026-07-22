import { workoutService } from '@/services/workout.service'
import api from '@/services/api'

jest.mock('@/services/api')
const mockedApi = api as jest.Mocked<typeof api>

describe('workoutService', () => {
  beforeEach(() => { jest.clearAllMocks() })

  it('getPlans calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await workoutService.getPlans()
    expect(mockedApi.get).toHaveBeenCalledWith('/workout-plans')
  })

  it('getPlan calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await workoutService.getPlan('1')
    expect(mockedApi.get).toHaveBeenCalledWith('/workout-plans/1')
  })

  it('startSession calls correct endpoint', async () => {
    mockedApi.post.mockResolvedValue({ data: {} })
    await workoutService.startSession('day-1')
    expect(mockedApi.post).toHaveBeenCalledWith('/workout-sessions', { dayId: 'day-1' })
  })

  it('getSession calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await workoutService.getSession('s1')
    expect(mockedApi.get).toHaveBeenCalledWith('/workout-sessions/s1')
  })

  it('logSet calls correct endpoint', async () => {
    mockedApi.post.mockResolvedValue({ data: {} })
    const data = { exerciseSet: { exerciseId: 'e1', weight: 50, reps: 10, setNumber: 1 } }
    await workoutService.logSet('s1', data)
    expect(mockedApi.post).toHaveBeenCalledWith('/workout-sessions/s1/sets', data)
  })

  it('completeSession calls correct endpoint', async () => {
    mockedApi.patch.mockResolvedValue({ data: {} })
    await workoutService.completeSession('s1')
    expect(mockedApi.patch).toHaveBeenCalledWith('/workout-sessions/s1/complete')
  })

  it('getExerciseHistory calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await workoutService.getExerciseHistory('e1')
    expect(mockedApi.get).toHaveBeenCalledWith('/exercises/e1/history')
  })
})
