import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Table } from '../Table'

const columns = [
  { key: 'name', header: 'Nome', sortable: true },
  { key: 'email', header: 'Email' },
]

const data = [
  { id: '1', name: 'João', email: 'joao@test.com' },
  { id: '2', name: 'Maria', email: 'maria@test.com' },
]

describe('Table', () => {
  it('renders column headers', () => {
    render(<Table columns={columns} data={data} />)
    expect(screen.getByText('Nome')).toBeInTheDocument()
    expect(screen.getByText('Email')).toBeInTheDocument()
  })

  it('renders data rows', () => {
    render(<Table columns={columns} data={data} />)
    expect(screen.getByText('João')).toBeInTheDocument()
    expect(screen.getByText('Maria')).toBeInTheDocument()
  })

  it('renders empty message when no data', () => {
    render(<Table columns={columns} data={[]} emptyMessage="Vazio" />)
    expect(screen.getByText('Vazio')).toBeInTheDocument()
  })

  it('renders custom cell content via render prop', () => {
    const cols = [
      { key: 'name', header: 'Nome', render: (item: any) => <strong>{item.name}</strong> },
    ]
    render(<Table columns={cols} data={data} />)
    expect(screen.getByText('João').tagName).toBe('STRONG')
  })

  it('handles sort click', async () => {
    const handleSort = vi.fn()
    render(<Table columns={columns} data={data} onSort={handleSort} />)
    await userEvent.click(screen.getByText('Nome'))
    expect(handleSort).toHaveBeenCalledWith('name')
  })
})
