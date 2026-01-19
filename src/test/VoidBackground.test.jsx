import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import VoidBackground from '../components/VoidBackground'

describe('VoidBackground', () => {
  it('renders a canvas element', () => {
    const { container } = render(<VoidBackground />)
    const canvas = container.querySelector('canvas')
    expect(canvas).toBeInTheDocument()
  })
})
