import { render, screen, fireEvent } from '@testing-library/react-native'
import { SetRow } from '../SetRow'

describe('SetRow', () => {
  const setsConfig = { sets: 3, reps: 10 }

  it('renders hint text with sets and reps', () => {
    render(<SetRow exerciseId="ex-1" setsConfig={setsConfig} onLogSet={jest.fn()} />)
    expect(screen.getByText('3 séries de 10 reps')).toBeTruthy()
  })

  it('calls onLogSet with valid values', () => {
    const onLogSet = jest.fn()
    render(<SetRow exerciseId="ex-1" setsConfig={setsConfig} onLogSet={onLogSet} />)
    fireEvent.changeText(screen.getByPlaceholderText('0'), '50')
    fireEvent.press(screen.getByText('OK'))
    expect(onLogSet).toHaveBeenCalledWith('ex-1', 50, 10)
  })

  it('does not call onLogSet with invalid weight', () => {
    const onLogSet = jest.fn()
    render(<SetRow exerciseId="ex-1" setsConfig={setsConfig} onLogSet={onLogSet} />)
    fireEvent.press(screen.getByText('OK'))
    expect(onLogSet).not.toHaveBeenCalled()
  })

  it('does not call onLogSet when weight is empty and OK pressed', () => {
    const onLogSet = jest.fn()
    render(<SetRow exerciseId="ex-1" setsConfig={setsConfig} onLogSet={onLogSet} />)
    fireEvent.press(screen.getByText('OK'))
    expect(onLogSet).not.toHaveBeenCalled()
  })
})
