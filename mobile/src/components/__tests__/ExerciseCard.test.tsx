import { render, screen } from '@testing-library/react-native'
import { ExerciseCard } from '../ExerciseCard'

const mockExercise = {
  id: '1',
  name: 'Supino Reto',
  muscleGroup: 'CHEST' as any,
  equipment: 'BARBELL' as any,
  difficulty: 'INTERMEDIATE' as any,
}

describe('ExerciseCard', () => {
  it('renders exercise name', () => {
    render(<ExerciseCard exercise={mockExercise} />)
    expect(screen.getByText('Supino Reto')).toBeTruthy()
  })

  it('renders muscle group, equipment, and difficulty tags', () => {
    render(<ExerciseCard exercise={mockExercise} />)
    expect(screen.getByText('CHEST')).toBeTruthy()
    expect(screen.getByText('BARBELL')).toBeTruthy()
    expect(screen.getByText('INTERMEDIATE')).toBeTruthy()
  })
})
