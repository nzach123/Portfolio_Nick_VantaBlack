import { render } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import VoidBackground from '../components/VoidBackground'

describe('VoidBackground', () => {
  it('renders a canvas element', () => {
    const { container } = render(<VoidBackground />)
    const canvas = container.querySelector('canvas')
    expect(canvas).toBeInTheDocument()
  })

  it('has aria-hidden="true" to hide decorative canvas from screen readers', () => {
    const { getByTestId } = render(<VoidBackground />)
    const container = getByTestId('void-bg')
    expect(container).toHaveAttribute('aria-hidden', 'true')
  })

  it('renders static fallback when prefers-reduced-motion is reduce', () => {
    // Mock matchMedia to return true for reduced motion
    window.matchMedia = vi.fn().mockImplementation((query) => ({
      matches: query === '(prefers-reduced-motion: reduce)',
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }))

    const { getByTestId } = render(<VoidBackground />)
    expect(getByTestId('void-bg-fallback')).toBeInTheDocument()
  })
})
