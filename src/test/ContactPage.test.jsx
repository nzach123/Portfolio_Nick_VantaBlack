import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import { describe, it, expect, vi } from 'vitest'
import ContactPage from '../pages/ContactPage'

describe('ContactPage', () => {
    // Mock clipboard API
    const mockClipboard = {
        writeText: vi.fn(),
    }
    Object.assign(navigator, { clipboard: mockClipboard })

    it('renders the contact header', () => {
        render(<ContactPage />)
        expect(screen.getByText("Let's Connect")).toBeInTheDocument()
        expect(screen.getByText(/available for freelance projects/i)).toBeInTheDocument()
    })

    it('renders the email address', () => {
        render(<ContactPage />)
        const emailLink = screen.getByText('hello@nickvantablack.com')
        expect(emailLink).toBeInTheDocument()
        expect(emailLink).toHaveAttribute('href', 'mailto:hello@nickvantablack.com')
    })

    it('copies email to clipboard when button is clicked', async () => {
        render(<ContactPage />)
        const copyButton = screen.getByRole('button', { name: /copy email address/i })

        fireEvent.click(copyButton)

        expect(mockClipboard.writeText).toHaveBeenCalledWith('hello@nickvantablack.com')

        // Check for visual feedback
        expect(await screen.findByText('Copied')).toBeInTheDocument()

        // Wait for it to revert (using fake timers would be cleaner but this is integration-ish)
        // For unit test speed, we might want to check for state change logic or mock setTimeout
        // But for now, ensuring the initial change happens is key.
    })

    it('renders social links', () => {
        render(<ContactPage />)
        expect(screen.getByText(/LinkedIn/i)).toBeInTheDocument()
        expect(screen.getByText(/GitHub/i)).toBeInTheDocument()
        expect(screen.getByText(/Twitter/i)).toBeInTheDocument()
    })
})
