import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Input } from '../Input'

describe('Input', () => {
  it('renders input element', () => {
    render(<Input placeholder="Digite..." />)
    expect(screen.getByPlaceholderText('Digite...')).toBeInTheDocument()
  })

  it('renders label', () => {
    render(<Input label="Nome" />)
    expect(screen.getByLabelText('Nome')).toBeInTheDocument()
  })

  it('renders error message', () => {
    render(<Input label="Email" error="Email inválido" />)
    expect(screen.getByText('Email inválido')).toBeInTheDocument()
  })

  it('renders left icon', () => {
    render(<Input leftIcon={<span data-testid="left-icon">L</span>} />)
    expect(screen.getByTestId('left-icon')).toBeInTheDocument()
  })

  it('handles value change', async () => {
    const handleChange = vi.fn()
    render(<Input label="Name" onChange={handleChange} />)
    const input = screen.getByLabelText('Name')
    await userEvent.type(input, 'João')
    expect(handleChange).toHaveBeenCalled()
  })

  it('generates id from label', () => {
    render(<Input label="Nome Completo" />)
    expect(screen.getByLabelText('Nome Completo')).toHaveAttribute('id', 'nome-completo')
  })
})
