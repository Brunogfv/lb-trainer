import { render, screen, fireEvent } from '@testing-library/react-native'
import LoginScreen from '../(auth)/login'

const mockMutate = jest.fn()
jest.mock('@/hooks/useAuth', () => ({
  useLogin: () => ({ mutate: mockMutate, isPending: false }),
}))

describe('LoginScreen', () => {
  beforeEach(() => { jest.clearAllMocks() })

  it('renders title and subtitle', () => {
    render(<LoginScreen />)
    expect(screen.getByText('LB Trainer')).toBeTruthy()
    expect(screen.getByText('Faça login para continuar')).toBeTruthy()
  })

  it('renders email and password inputs', () => {
    render(<LoginScreen />)
    expect(screen.getByPlaceholderText('seu@email.com')).toBeTruthy()
    expect(screen.getByPlaceholderText('Sua senha')).toBeTruthy()
  })

  it('renders Entrar and Criar conta buttons', () => {
    render(<LoginScreen />)
    expect(screen.getByText('Entrar')).toBeTruthy()
    expect(screen.getByText('Criar conta')).toBeTruthy()
  })
})
