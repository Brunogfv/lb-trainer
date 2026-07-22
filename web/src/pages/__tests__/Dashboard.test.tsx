import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Dashboard } from '../dashboard/Dashboard'

vi.mock('@/components/shared/PageHeader', () => ({
  PageHeader: ({ title }: { title: string }) => <div>{title}</div>,
}))

describe('Dashboard', () => {
  it('renders PageHeader with title', () => {
    render(<Dashboard />)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('renders stat cards', () => {
    render(<Dashboard />)
    expect(screen.getByText('Total de Alunos')).toBeInTheDocument()
    expect(screen.getByText('Treinos Hoje')).toBeInTheDocument()
    expect(screen.getByText('Pagamentos Pendentes')).toBeInTheDocument()
    expect(screen.getByText('Evolução Média')).toBeInTheDocument()
  })

  it('renders stat values', () => {
    render(<Dashboard />)
    expect(screen.getByText('24')).toBeInTheDocument()
    expect(screen.getByText('8')).toBeInTheDocument()
    expect(screen.getByText('78%')).toBeInTheDocument()
  })

  it('renders recent activities section', () => {
    render(<Dashboard />)
    expect(screen.getByText('Atividades Recentes')).toBeInTheDocument()
    const activities = screen.getByText('Atividades Recentes').closest('div')!.parentElement!
    expect(activities).toHaveTextContent('Maria Silva')
    expect(activities).toHaveTextContent('João Santos')
    expect(activities).toHaveTextContent('Ana Oliveira')
  })

  it('renders upcoming payments section', () => {
    render(<Dashboard />)
    expect(screen.getByText('Próximos Pagamentos')).toBeInTheDocument()
    expect(screen.getByText(/R\$ 150,00/)).toBeInTheDocument()
    expect(screen.getByText(/R\$ 200,00/)).toBeInTheDocument()
  })
})
