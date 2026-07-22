import { render, screen, fireEvent } from '@testing-library/react-native'
import RegisterScreen from '../(auth)/register'

const mockMutate = jest.fn()
jest.mock('@/hooks/useAuth', () => ({
  useRegister: () => ({ mutate: mockMutate, isPending: false }),
}))

describe('RegisterScreen', () => {
  beforeEach(() => { jest.clearAllMocks() })

  it('renders title and subtitle', () => {
    render(<RegisterScreen />)
    expect(screen.getByText('Criar Conta')).toBeTruthy()
    expect(screen.getByText('Preencha os dados abaixo')).toBeTruthy()
  })

  it('renders name, email, password inputs', () => {
    render(<RegisterScreen />)
    expect(screen.getByPlaceholderText('Seu nome')).toBeTruthy()
    expect(screen.getByPlaceholderText('seu@email.com')).toBeTruthy()
  })

  it('renders role toggle buttons', () => {
    render(<RegisterScreen />)
    expect(screen.getByText('Aluno')).toBeTruthy()
    expect(screen.getByText('Personal')).toBeTruthy()
  })

  it('shows CREF field when Personal is selected', () => {
    render(<RegisterScreen />)
    fireEvent.press(screen.getByText('Personal'))
    expect(screen.getByPlaceholderText('Ex: 12345-G/SP')).toBeTruthy()
  })
})
