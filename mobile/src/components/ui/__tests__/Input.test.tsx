import { render, screen, fireEvent } from '@testing-library/react-native'
import { Input } from '../Input'

describe('Input', () => {
  it('renders label', () => {
    render(<Input label="Nome" />)
    expect(screen.getByText('Nome')).toBeTruthy()
  })

  it('renders error message', () => {
    render(<Input label="Email" error="Email inválido" />)
    expect(screen.getByText('Email inválido')).toBeTruthy()
  })

  it('calls onChangeText when text changes', () => {
    const onChangeText = jest.fn()
    render(<Input label="Nome" onChangeText={onChangeText} />)
    fireEvent.changeText(screen.getByDisplayValue(''), 'João')
    expect(onChangeText).toHaveBeenCalledWith('João')
  })

  it('renders without label', () => {
    render(<Input placeholder="Digite..." />)
    expect(screen.getByPlaceholderText('Digite...')).toBeTruthy()
  })
})
