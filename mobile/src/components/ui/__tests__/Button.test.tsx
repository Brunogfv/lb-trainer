import { render, screen, fireEvent } from '@testing-library/react-native'
import { ActivityIndicator } from 'react-native'
import { Button } from '../Button'

describe('Button', () => {
  it('renders title', () => {
    render(<Button title="Entrar" onPress={jest.fn()} />)
    expect(screen.getByText('Entrar')).toBeTruthy()
  })

  it('calls onPress when pressed', () => {
    const onPress = jest.fn()
    render(<Button title="Entrar" onPress={onPress} />)
    fireEvent.press(screen.getByText('Entrar'))
    expect(onPress).toHaveBeenCalledTimes(1)
  })

  it('shows loading indicator when loading', () => {
    const { UNSAFE_getByType } = render(<Button title="Entrar" onPress={jest.fn()} loading />)
    expect(screen.queryByText('Entrar')).toBeNull()
  })

  it('disables button when disabled', () => {
    render(<Button title="Entrar" onPress={jest.fn()} disabled />)
    fireEvent.press(screen.getByText('Entrar'))
    expect(jest.fn()).not.toHaveBeenCalled()
  })

  it('disables button when loading', () => {
    const onPress = jest.fn()
    render(<Button title="Entrar" onPress={onPress} loading />)
    const activityIndicator = screen.UNSAFE_getByType(ActivityIndicator)
    expect(activityIndicator).toBeTruthy()
    expect(onPress).not.toHaveBeenCalled()
  })
})
