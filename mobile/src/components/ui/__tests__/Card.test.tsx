import { render, screen } from '@testing-library/react-native'
import { Text } from 'react-native'
import { Card } from '../Card'

describe('Card', () => {
  it('renders children', () => {
    render(<Card><Text>Content</Text></Card>)
    expect(screen.getByText('Content')).toBeTruthy()
  })
})
