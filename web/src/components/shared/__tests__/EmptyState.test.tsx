import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { EmptyState } from '../EmptyState'

describe('EmptyState', () => {
  it('renders title', () => {
    render(<EmptyState title="Nada aqui" />)
    expect(screen.getByText('Nada aqui')).toBeInTheDocument()
  })

  it('renders description', () => {
    render(<EmptyState title="Vazio" description="Nenhum registro encontrado" />)
    expect(screen.getByText('Nenhum registro encontrado')).toBeInTheDocument()
  })

  it('renders action', () => {
    render(<EmptyState title="Vazio" action={<button>Adicionar</button>} />)
    expect(screen.getByRole('button', { name: /adicionar/i })).toBeInTheDocument()
  })

  it('renders icon', () => {
    render(<EmptyState title="Vazio" icon={<span data-testid="icon">I</span>} />)
    expect(screen.getByTestId('icon')).toBeInTheDocument()
  })
})
