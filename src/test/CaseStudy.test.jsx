import { render, screen } from '@testing-library/react'
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest'
import { MemoryRouter, Routes, Route } from 'react-router-dom'
import CaseStudy from '../pages/CaseStudy'

// Mock IntersectionObserver
const observe = vi.fn()
const unobserve = vi.fn()
const disconnect = vi.fn()

window.IntersectionObserver = class IntersectionObserver {
    constructor(callback, options) {
        this.callback = callback
        this.options = options
    }
    observe = observe
    unobserve = unobserve
    disconnect = disconnect
}

describe('CaseStudy', () => {

    it('renders 404 state for invalid project ID', () => {
        render(
            <MemoryRouter initialEntries={['/work/invalid-id']}>
                <Routes>
                    <Route path="/work/:id" element={<CaseStudy />} />
                </Routes>
            </MemoryRouter>
        )
        expect(screen.getByText('Case Study Not Found')).toBeInTheDocument()
    })

    it('renders a valid case study', () => {
        render(
            <MemoryRouter initialEntries={['/work/enterprise-rebrand']}>
                <Routes>
                    <Route path="/work/:id" element={<CaseStudy />} />
                </Routes>
            </MemoryRouter>
        )

        // Header
        expect(screen.getByText('Enterprise Rebrand')).toBeInTheDocument()
        expect(screen.getByText('Brand Strategy')).toBeInTheDocument()

        // STAR Section Titles
        expect(screen.getByText('The Challenge')).toBeInTheDocument()
        expect(screen.getByText('The Insight')).toBeInTheDocument()
        expect(screen.getByText('The Execution')).toBeInTheDocument()
        expect(screen.getByText('The Result')).toBeInTheDocument()
    })

    it('renders specific content for different projects', () => {
        render(
            <MemoryRouter initialEntries={['/work/neobank-mobile-app']}>
                <Routes>
                    <Route path="/work/:id" element={<CaseStudy />} />
                </Routes>
            </MemoryRouter>
        )

        expect(screen.getByText('NeoBank Mobile Experience')).toBeInTheDocument()
        expect(screen.getByText('Product Design')).toBeInTheDocument()
        // Check for specific stats
        expect(screen.getByText('+140%')).toBeInTheDocument() // DAU Increase
    })

    it('registers intersection observer for sections', () => {
        const { container } = render(
            <MemoryRouter initialEntries={['/work/enterprise-rebrand']}>
                <Routes>
                    <Route path="/work/:id" element={<CaseStudy />} />
                </Routes>
            </MemoryRouter>
        )

        const sections = container.querySelectorAll('.case-study__section')
        expect(sections.length).toBeGreaterThan(0)
        expect(observe).toHaveBeenCalled()
    })
})
