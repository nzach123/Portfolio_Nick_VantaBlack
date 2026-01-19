import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import App from './App'

describe('App', () => {
  it('renders the correct title', () => {
    render(<App />)
    expect(screen.getByText('Nick VantaBlack')).toBeInTheDocument()
  })

  it('renders the correct tagline', () => {
    render(<App />)
    expect(screen.getByText('Cutting through the noise.')).toBeInTheDocument()
  })
})
