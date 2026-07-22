import { render, screen } from '@testing-library/react-native'
import ExercisesScreen from '../(tabs)/exercises/index'

jest.mock('@/hooks/useExercises', () => ({
  useExercises: jest.fn(() => ({
    data: {
      data: [
        { id: '1', name: 'Supino', muscleGroup: 'CHEST', equipment: 'BARBELL', difficulty: 'INTERMEDIATE' },
        { id: '2', name: 'Rosca', muscleGroup: 'BICEPS', equipment: 'DUMBBELL', difficulty: 'BEGINNER' },
      ],
    },
    isLoading: false,
  })),
}))

describe('ExercisesScreen', () => {
  it('renders exercise list', () => {
    render(<ExercisesScreen />)
    expect(screen.getByText('Supino')).toBeTruthy()
    expect(screen.getByText('Rosca')).toBeTruthy()
  })

  it('renders muscle group tags', () => {
    render(<ExercisesScreen />)
    expect(screen.getByText('CHEST')).toBeTruthy()
    expect(screen.getByText('BICEPS')).toBeTruthy()
  })

  it('renders filter picker with default option', () => {
    render(<ExercisesScreen />)
    expect(screen.getByText('Todos')).toBeTruthy()
  })
})
