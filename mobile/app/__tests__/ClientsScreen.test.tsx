import { render, screen } from '@testing-library/react-native'
import ClientsScreen from '../(tabs)/clients/index'

jest.mock('@/hooks/useClients', () => ({
  useClients: jest.fn(() => ({
    data: {
      data: {
        content: [
          { id: '1', name: 'Maria', email: 'maria@test.com', phone: '11999999999', status: 'ACTIVE', goal: 'MUSCLE_GAIN', trainerId: 't1', createdAt: '', updatedAt: '' },
          { id: '2', name: 'João', email: 'joao@test.com', phone: '', status: 'INACTIVE', goal: 'WEIGHT_LOSS', trainerId: 't1', createdAt: '', updatedAt: '' },
        ],
        totalElements: 2,
      },
    },
    isLoading: false,
  })),
}))

describe('ClientsScreen', () => {
  it('renders client list', () => {
    render(<ClientsScreen />)
    expect(screen.getByText('Maria')).toBeTruthy()
    expect(screen.getByText('João')).toBeTruthy()
  })

  it('renders client emails', () => {
    render(<ClientsScreen />)
    expect(screen.getByText('maria@test.com')).toBeTruthy()
    expect(screen.getByText('joao@test.com')).toBeTruthy()
  })

  it('renders new client button', () => {
    render(<ClientsScreen />)
    expect(screen.getByText('+ Novo Cliente')).toBeTruthy()
  })
})
