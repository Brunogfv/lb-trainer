import { render, screen } from '@testing-library/react-native'
import BillingScreen from '../(tabs)/billing/index'

const mockPayments = {
  success: true,
  data: {
    content: [
      { id: '1', clientId: 'c1', clientName: 'Maria', amount: 150, dueDate: '2024-07-15', status: 'PENDING', paymentMethod: 'PIX', createdAt: '', updatedAt: '' },
      { id: '2', clientId: 'c2', amount: 200, dueDate: '2024-07-01', paidDate: '2024-07-01', status: 'PAID', paymentMethod: 'CREDIT_CARD', createdAt: '', updatedAt: '' },
    ],
    totalElements: 2,
  },
  timestamp: '',
}

jest.mock('@tanstack/react-query', () => ({
  ...jest.requireActual('@tanstack/react-query'),
  useQuery: jest.fn(() => ({ data: mockPayments, isLoading: false })),
}))

describe('BillingScreen', () => {
  it('renders payment client names', () => {
    render(<BillingScreen />)
    expect(screen.getByText('Maria')).toBeTruthy()
  })

  it('renders formatted currency', () => {
    render(<BillingScreen />)
    expect(screen.getAllByText('R$ 150,00').length).toBeGreaterThanOrEqual(1)
    expect(screen.getAllByText('R$ 200,00').length).toBeGreaterThanOrEqual(1)
  })

  it('renders status labels', () => {
    render(<BillingScreen />)
    expect(screen.getByText('Pendente')).toBeTruthy()
    expect(screen.getByText('Pago')).toBeTruthy()
  })
})
