import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import { Avatar } from '../Avatar'

describe('Avatar', () => {
  it('renders initials when no avatarUrl', () => {
    render(<Avatar name="João Silva" />)
    expect(screen.getByText('JS')).toBeInTheDocument()
  })

  it('renders image when avatarUrl is provided', () => {
    render(<Avatar name="João Silva" avatarUrl="/photo.jpg" />)
    const img = screen.getByAltText('João Silva')
    expect(img).toBeInTheDocument()
    expect(img).toHaveAttribute('src', '/photo.jpg')
  })

  it('renders different sizes', () => {
    const { rerender } = render(<Avatar name="Test" size="sm" />)
    expect(screen.getByText('T')).toBeInTheDocument()
    expect(screen.getByText('T').className).toContain('h-8')

    rerender(<Avatar name="Test" size="lg" />)
    expect(screen.getByText('T').className).toContain('h-12')
  })
})
