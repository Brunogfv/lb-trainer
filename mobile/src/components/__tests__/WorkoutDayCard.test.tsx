import { render, screen } from '@testing-library/react-native'
import { WorkoutDayCard } from '../WorkoutDayCard'

const mockDay = {
  id: 'day-1',
  name: 'Peito e Tríceps',
  order: 1,
  exercises: [
    { id: 'we-1', exerciseId: 'ex-1', exercise: { id: 'ex-1', name: 'Supino Reto', muscleGroup: 'CHEST' as any, equipment: 'BARBELL' as any, difficulty: 'INTERMEDIATE' as any }, sets: 3, reps: 10, restSeconds: 60, order: 1 },
    { id: 'we-2', exerciseId: 'ex-2', exercise: { id: 'ex-2', name: 'Tríceps Pulley', muscleGroup: 'TRICEPS' as any, equipment: 'CABLE' as any, difficulty: 'BEGINNER' as any }, sets: 3, reps: 12, order: 2 },
  ],
}

describe('WorkoutDayCard', () => {
  it('renders day name', () => {
    render(<WorkoutDayCard day={mockDay} />)
    expect(screen.getByText('Peito e Tríceps')).toBeTruthy()
  })

  it('renders day order', () => {
    render(<WorkoutDayCard day={mockDay} />)
    expect(screen.getByText('Dia 1')).toBeTruthy()
  })

  it('renders exercise names', () => {
    render(<WorkoutDayCard day={mockDay} />)
    expect(screen.getByText('Supino Reto')).toBeTruthy()
    expect(screen.getByText('Tríceps Pulley')).toBeTruthy()
  })

  it('renders exercise sets and reps', () => {
    render(<WorkoutDayCard day={mockDay} />)
    expect(screen.getByText('3x 10 · 60s')).toBeTruthy()
    expect(screen.getByText('3x 12')).toBeTruthy()
  })
})
