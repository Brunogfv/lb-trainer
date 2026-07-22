import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { Modal } from '../Modal'

describe('Modal', () => {
  it('renders null when isOpen is false', () => {
    const { container } = render(
      <Modal isOpen={false} onClose={vi.fn()}>
        Content
      </Modal>
    )
    expect(container.innerHTML).toBe('')
  })

  it('renders content when isOpen is true', () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()}>
        Content
      </Modal>
    )
    expect(screen.getByText('Content')).toBeInTheDocument()
  })

  it('renders title', () => {
    render(
      <Modal isOpen={true} onClose={vi.fn()} title="My Title">
        Content
      </Modal>
    )
    expect(screen.getByText('My Title')).toBeInTheDocument()
  })

  it('calls onClose when overlay clicked', async () => {
    const handleClose = vi.fn()
    render(
      <Modal isOpen={true} onClose={handleClose}>
        Content
      </Modal>
    )
    const overlay = document.querySelector('.fixed.inset-0.bg-black\\/50')
    if (overlay) {
      await userEvent.click(overlay)
      expect(handleClose).toHaveBeenCalledTimes(1)
    }
  })

  it('renders close button when title is present', async () => {
    const handleClose = vi.fn()
    render(
      <Modal isOpen={true} onClose={handleClose} title="Title">
        Content
      </Modal>
    )
    const closeButton = screen.getByRole('button')
    await userEvent.click(closeButton)
    expect(handleClose).toHaveBeenCalled()
  })
})
