import { render, screen } from '@testing-library/react-native'
import ProgressScreen from '../(tabs)/progress/index'

jest.mock('@/hooks/useAuth', () => ({
  useProfile: jest.fn(() => ({
    data: { data: { id: '1', name: 'João', email: 'joao@test.com', role: 'CLIENT', createdAt: '', updatedAt: '' } },
    isLoading: false,
  })),
}))

jest.mock('@/hooks/useProgress', () => ({
  useProgressTimeline: jest.fn(() => ({
    data: {
      data: [
        { id: '1', clientId: 'c1', date: '2024-06-01', weight: 80, measurements: [], notes: 'Bom treino' },
        { id: '2', clientId: 'c1', date: '2024-06-15', weight: 78, measurements: [{ type: 'cintura', value: 85, unit: 'cm' }] },
      ],
    },
    isLoading: false,
  })),
}))

describe('ProgressScreen', () => {
  it('renders current weight card', () => {
    render(<ProgressScreen />)
    expect(screen.getByText('Peso Atual')).toBeTruthy()
    expect(screen.getAllByText('78.0 kg').length).toBeGreaterThanOrEqual(1)
  })

  it('renders progress records', () => {
    render(<ProgressScreen />)
    expect(screen.getByText('80.0 kg')).toBeTruthy()
  })

  it('renders notes', () => {
    render(<ProgressScreen />)
    expect(screen.getByText('Bom treino')).toBeTruthy()
  })

  it('renders measurements', () => {
    render(<ProgressScreen />)
    expect(screen.getByText('cintura: 85cm')).toBeTruthy()
  })
})
