import { render, screen } from '@testing-library/react-native'
import WorkoutPlansScreen from '../(tabs)/workouts/index'

jest.mock('@/hooks/useWorkoutPlans', () => ({
  useWorkoutPlans: jest.fn(() => ({
    data: {
      data: [
        { id: '1', name: 'Plano A', description: 'Treino iniciante', startDate: '2024-01-01', days: [{ id: 'd1', name: 'Dia 1', order: 1, exercises: [] }] },
        { id: '2', name: 'Plano B', startDate: '2024-02-01', days: [] },
      ],
    },
    isLoading: false,
  })),
}))

describe('WorkoutPlansScreen', () => {
  it('renders plan names', () => {
    render(<WorkoutPlansScreen />)
    expect(screen.getByText('Plano A')).toBeTruthy()
    expect(screen.getByText('Plano B')).toBeTruthy()
  })

  it('renders plan description', () => {
    render(<WorkoutPlansScreen />)
    expect(screen.getByText('Treino iniciante')).toBeTruthy()
  })

  it('renders plan metadata', () => {
    render(<WorkoutPlansScreen />)
    expect(screen.getByText(/1 dias/)).toBeTruthy()
    expect(screen.getByText(/0 dias/)).toBeTruthy()
  })
})
