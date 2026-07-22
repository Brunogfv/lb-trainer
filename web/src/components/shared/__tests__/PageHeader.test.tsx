import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { PageHeader } from '../PageHeader'

describe('PageHeader', () => {
  it('renders title', () => {
    render(<PageHeader title="Dashboard" />)
    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })

  it('renders breadcrumbs', () => {
    const breadcrumbs = [
      { label: 'Home', href: '/' },
      { label: 'Clientes', href: '/clients' },
      { label: 'Detalhe' },
    ]
    render(<PageHeader title="Detalhe" breadcrumbs={breadcrumbs} />)
    expect(screen.getByText('Home')).toBeInTheDocument()
    expect(screen.getByText('Clientes')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: /detalhe/i })).toBeInTheDocument()
  })

  it('renders actions', () => {
    render(<PageHeader title="Title" actions={<button>Novo</button>} />)
    expect(screen.getByRole('button', { name: /novo/i })).toBeInTheDocument()
  })
})
