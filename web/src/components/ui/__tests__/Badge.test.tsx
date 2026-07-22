import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Badge } from '../Badge'

describe('Badge', () => {
  it('renders children', () => {
    render(<Badge>Test</Badge>)
    expect(screen.getByText('Test')).toBeInTheDocument()
  })

  it('renders with status mapping', () => {
    render(<Badge status="ACTIVE" />)
    expect(screen.getByText('Ativo')).toBeInTheDocument()
  })

  it('renders with explicit variant', () => {
    render(<Badge variant="danger">Error</Badge>)
    const badge = screen.getByText('Error')
    expect(badge.className).toContain('bg-danger-50')
  })

  it('renders status labels from STATUS_LABELS', () => {
    render(<Badge status="OVERDUE" />)
    expect(screen.getByText('Vencido')).toBeInTheDocument()
  })

  it('defaults to gray when no variant or status', () => {
    render(<Badge>Default</Badge>)
    const badge = screen.getByText('Default')
    expect(badge.className).toContain('bg-gray-100')
  })
})
