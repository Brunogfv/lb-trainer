import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Select } from '../Select'

const options = [
  { value: '1', label: 'Opção 1' },
  { value: '2', label: 'Opção 2' },
]

describe('Select', () => {
  it('renders select with options', () => {
    render(<Select options={options} />)
    expect(screen.getByRole('combobox')).toBeInTheDocument()
    expect(screen.getByText('Opção 1')).toBeInTheDocument()
    expect(screen.getByText('Opção 2')).toBeInTheDocument()
  })

  it('renders label', () => {
    render(<Select label="Categoria" options={options} />)
    expect(screen.getByLabelText('Categoria')).toBeInTheDocument()
  })

  it('renders placeholder', () => {
    render(<Select placeholder="Selecione..." options={options} />)
    expect(screen.getByText('Selecione...')).toBeInTheDocument()
  })

  it('renders error', () => {
    render(<Select label="Categoria" options={options} error="Campo obrigatório" />)
    expect(screen.getByText('Campo obrigatório')).toBeInTheDocument()
  })

  it('handles value change', async () => {
    const handleChange = vi.fn()
    render(<Select label="Categoria" options={options} onChange={handleChange} />)
    const select = screen.getByLabelText('Categoria')
    await userEvent.selectOptions(select, '2')
    expect(handleChange).toHaveBeenCalled()
  })
})
