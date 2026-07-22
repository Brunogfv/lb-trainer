import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ConfirmDialog } from '../ConfirmDialog'

describe('ConfirmDialog', () => {
  it('renders modal when isOpen', () => {
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
        title="Confirmar"
        message="Tem certeza?"
      />
    )
    expect(screen.getByRole('heading', { name: /confirmar/i })).toBeInTheDocument()
    expect(screen.getByText('Tem certeza?')).toBeInTheDocument()
  })

  it('calls onConfirm when confirm button clicked', async () => {
    const handleConfirm = vi.fn()
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={vi.fn()}
        onConfirm={handleConfirm}
        title="Confirmar"
        message="Tem certeza?"
      />
    )
    await userEvent.click(screen.getByRole('button', { name: /confirmar/i }))
    expect(handleConfirm).toHaveBeenCalledTimes(1)
  })

  it('calls onClose when cancel button clicked', async () => {
    const handleClose = vi.fn()
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={handleClose}
        onConfirm={vi.fn()}
        title="Confirmar"
        message="Tem certeza?"
      />
    )
    await userEvent.click(screen.getByRole('button', { name: /cancelar/i }))
    expect(handleClose).toHaveBeenCalledTimes(1)
  })

  it('renders with custom button text', () => {
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
        title="Title"
        message="Message"
        confirmText="Sim"
        cancelText="Não"
      />
    )
    expect(screen.getByText('Sim')).toBeInTheDocument()
    expect(screen.getByText('Não')).toBeInTheDocument()
  })

  it('disables buttons when isLoading', () => {
    render(
      <ConfirmDialog
        isOpen={true}
        onClose={vi.fn()}
        onConfirm={vi.fn()}
        title="Title"
        message="Message"
        isLoading={true}
      />
    )
    const buttons = screen.getAllByRole('button')
    buttons.forEach(button => {
      expect(button).toBeDisabled()
    })
  })
})
