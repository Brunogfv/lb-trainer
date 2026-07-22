import { render, screen } from '@testing-library/react-native'
import DashboardScreen from '../(tabs)'

jest.mock('@/hooks/useAuth', () => ({
  useProfile: jest.fn(() => ({
    data: { data: { id: '1', name: 'João', email: 'joao@test.com', role: 'TRAINER', createdAt: '', updatedAt: '' } },
    isLoading: false,
  })),
}))

jest.mock('@/hooks/useWorkoutPlans', () => ({
  useWorkoutPlans: jest.fn(() => ({
    data: { data: [{ id: '1', name: 'Plano A', startDate: '2024-01-01', days: [] }] },
    isLoading: false,
  })),
}))

describe('DashboardScreen', () => {
  it('renders greeting with user name', () => {
    render(<DashboardScreen />)
    expect(screen.getByText('Olá, João')).toBeTruthy()
  })

  it('renders summary card', () => {
    render(<DashboardScreen />)
    expect(screen.getByText('Resumo')).toBeTruthy()
    expect(screen.getByText('1')).toBeTruthy()
    expect(screen.getByText('Planos')).toBeTruthy()
  })

  it('renders next workout', () => {
    render(<DashboardScreen />)
    expect(screen.getByText('Próximo Treino')).toBeTruthy()
    expect(screen.getByText('Plano A')).toBeTruthy()
  })
})
