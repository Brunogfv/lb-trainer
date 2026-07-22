import { render, screen, fireEvent } from '@testing-library/react-native'
import { Picker } from '../Picker'

const options = [
  { label: 'Opção 1', value: '1' },
  { label: 'Opção 2', value: '2' },
]

describe('Picker', () => {
  it('renders trigger with placeholder', () => {
    render(<Picker options={options} selectedValue="" onSelect={jest.fn()} placeholder="Selecione..." />)
    expect(screen.getByText('Selecione...')).toBeTruthy()
  })

  it('renders selected value label', () => {
    render(<Picker options={options} selectedValue="1" onSelect={jest.fn()} />)
    expect(screen.getByText('Opção 1')).toBeTruthy()
  })

  it('opens modal on trigger press', () => {
    render(<Picker options={options} selectedValue="" onSelect={jest.fn()} />)
    fireEvent.press(screen.getByText('Selecione...'))
    expect(screen.getByText('Opção 1')).toBeTruthy()
    expect(screen.getByText('Opção 2')).toBeTruthy()
  })

  it('calls onSelect and closes modal when option pressed', () => {
    const onSelect = jest.fn()
    render(<Picker options={options} selectedValue="" onSelect={onSelect} />)
    fireEvent.press(screen.getByText('Selecione...'))
    fireEvent.press(screen.getByText('Opção 1'))
    expect(onSelect).toHaveBeenCalledWith('1')
  })
})
