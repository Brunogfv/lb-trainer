import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { DataTable } from '../DataTable'

const columns = [
  { key: 'name', header: 'Nome', sortable: true },
  { key: 'email', header: 'Email' },
]

const data = [
  { id: '1', name: 'João', email: 'joao@test.com' },
  { id: '2', name: 'Maria', email: 'maria@test.com' },
]

describe('DataTable', () => {
  it('renders data in table', () => {
    render(<DataTable columns={columns} data={data} />)
    expect(screen.getByText('João')).toBeInTheDocument()
    expect(screen.getByText('Maria')).toBeInTheDocument()
  })

  it('renders search input when onSearch provided', () => {
    render(<DataTable columns={columns} data={data} onSearch={vi.fn()} />)
    expect(screen.getByPlaceholderText('Buscar...')).toBeInTheDocument()
  })

  it('renders pagination when totalPages > 1', () => {
    render(
      <DataTable
        columns={columns}
        data={data}
        totalElements={25}
        page={0}
        size={10}
        onPageChange={vi.fn()}
      />
    )
    expect(screen.getByText('1 / 3')).toBeInTheDocument()
  })

  it('handles page change', async () => {
    const handlePageChange = vi.fn()
    render(
      <DataTable
        columns={columns}
        data={data}
        totalElements={25}
        page={0}
        size={10}
        onPageChange={handlePageChange}
      />
    )
    const buttons = screen.getAllByRole('button')
    const nextButton = buttons[buttons.length - 1]
    await userEvent.click(nextButton)
    expect(handlePageChange).toHaveBeenCalledWith(1)
  })

  it('shows loading spinner', () => {
    render(<DataTable columns={columns} data={[]} isLoading={true} />)
    expect(document.querySelector('.animate-spin')).toBeInTheDocument()
  })

  it('renders "Mostrando" info text when pagination is active', () => {
    render(
      <DataTable
        columns={columns}
        data={data}
        totalElements={25}
        page={0}
        size={10}
        onPageChange={vi.fn()}
      />
    )
    expect(screen.getByText(/mostrando/i)).toBeInTheDocument()
  })
})
