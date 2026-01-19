import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import AboutPage from '../pages/AboutPage'

describe('AboutPage', () => {
    it('renders the header', () => {
        render(<AboutPage />)
        expect(screen.getByText('The story behind')).toBeInTheDocument()
        expect(screen.getByText('the work.')).toBeInTheDocument()
    })

    it('renders the philosophy section', () => {
        render(<AboutPage />)
        expect(screen.getByText('Philosophy')).toBeInTheDocument()
        expect(screen.getByText(/Complexity is the enemy/)).toBeInTheDocument()
    })

    it('renders skills lists', () => {
        render(<AboutPage />)
        expect(screen.getByText('Strategy')).toBeInTheDocument()
        expect(screen.getByText('Content Strategy')).toBeInTheDocument()
        expect(screen.getByText('Tools')).toBeInTheDocument()
        expect(screen.getByText('Figma')).toBeInTheDocument()
    })
})
