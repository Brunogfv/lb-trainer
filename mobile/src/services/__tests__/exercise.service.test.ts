import { exerciseService } from '@/services/exercise.service'
import api from '@/services/api'

jest.mock('@/services/api')
const mockedApi = api as jest.Mocked<typeof api>

describe('exerciseService', () => {
  beforeEach(() => { jest.clearAllMocks() })

  it('getExercises calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await exerciseService.getExercises({ muscleGroup: 'CHEST' })
    expect(mockedApi.get).toHaveBeenCalledWith('/exercises', { params: { muscleGroup: 'CHEST' } })
  })

  it('getExercises calls without filters', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await exerciseService.getExercises()
    expect(mockedApi.get).toHaveBeenCalledWith('/exercises', { params: undefined })
  })

  it('getExercise calls correct endpoint', async () => {
    mockedApi.get.mockResolvedValue({ data: {} })
    await exerciseService.getExercise('1')
    expect(mockedApi.get).toHaveBeenCalledWith('/exercises/1')
  })
})
