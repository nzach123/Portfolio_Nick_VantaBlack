import { render, screen } from '@testing-library/react'
import { describe, it, expect } from 'vitest'
import { MemoryRouter } from 'react-router-dom'
import WorkPage from '../pages/WorkPage'

describe('WorkPage', () => {
    it('renders the page header', () => {
        render(
            <MemoryRouter>
                <WorkPage />
            </MemoryRouter>
        )
        expect(screen.getByText('Selected Work')).toBeInTheDocument()
        expect(screen.getByText('Case Studies')).toBeInTheDocument()
    })

    it('renders the list of projects', () => {
        render(
            <MemoryRouter>
                <WorkPage />
            </MemoryRouter>
        )

        // Check for specific project titles
        expect(screen.getByText('Enterprise Rebrand')).toBeInTheDocument()
        expect(screen.getByText('NeoBank Mobile Experience')).toBeInTheDocument()
        expect(screen.getByText('Nexus Analytics Dashboard')).toBeInTheDocument()
        expect(screen.getByText('Aura Luxury Fashion')).toBeInTheDocument()
    })

    it('renders links to case studies', () => {
        render(
            <MemoryRouter>
                <WorkPage />
            </MemoryRouter>
        )

        const links = screen.getAllByRole('link')
        // We have 4 projects, so we expect at least 4 links.
        expect(links.length).toBeGreaterThanOrEqual(4)

        // Verify hrefs
        expect(links[0]).toHaveAttribute('href', '/work/enterprise-rebrand')
    })

    it('displays project categories and descriptions', () => {
        render(
            <MemoryRouter>
                <WorkPage />
            </MemoryRouter>
        )
        expect(screen.getByText('Brand Strategy')).toBeInTheDocument()
        expect(screen.getByText(/Unified a fragmented global identity/)).toBeInTheDocument()
    })
})
