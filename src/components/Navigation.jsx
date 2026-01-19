import { useState, useEffect } from 'react'
import { Link, useLocation } from 'react-router-dom'
import './Navigation.css'

/**
 * Navigation - Sticky header with mobile hamburger menu
 * 
 * Features:
 * - Glassmorphism effect on scroll
 * - Mobile-first responsive design
 * - Animated hamburger toggle
 * - React Router integration
 */
const Navigation = () => {
    const [isScrolled, setIsScrolled] = useState(false)
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)
    const location = useLocation()

    // Handle scroll detection for glassmorphism effect
    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50)
        }

        window.addEventListener('scroll', handleScroll, { passive: true })
        return () => window.removeEventListener('scroll', handleScroll)
    }, [])

    // Close mobile menu on route change
    useEffect(() => {
        setIsMobileMenuOpen(false)
    }, [location.pathname])

    // Close mobile menu on escape key
    useEffect(() => {
        const handleEscape = (e) => {
            if (e.key === 'Escape') setIsMobileMenuOpen(false)
        }

        if (isMobileMenuOpen) {
            document.addEventListener('keydown', handleEscape)
            document.body.style.overflow = 'hidden'
        }

        return () => {
            document.removeEventListener('keydown', handleEscape)
            document.body.style.overflow = ''
        }
    }, [isMobileMenuOpen])

    const toggleMobileMenu = () => {
        setIsMobileMenuOpen(prev => !prev)
    }

    const navLinks = [
        { label: 'Work', to: '/work' },
        { label: 'About', to: '/about' },
        { label: 'Contact', to: '/#contact' },
    ]

    return (
        <header
            className={`nav ${isScrolled ? 'nav--scrolled' : ''}`}
            role="banner"
        >
            <div className="nav__container">
                {/* Logo / Wordmark */}
                <Link to="/" className="nav__logo" aria-label="Nick VantaBlack - Home">
                    <span className="nav__logo-text">NVB</span>
                </Link>

                {/* Desktop Navigation */}
                <nav className="nav__menu" role="navigation" aria-label="Main navigation">
                    <ul className="nav__list">
                        {navLinks.map(({ label, to }) => (
                            <li key={to} className="nav__item">
                                <Link
                                    to={to}
                                    className={`nav__link ${location.pathname === to ? 'nav__link--active' : ''}`}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                {/* Mobile Menu Toggle */}
                <button
                    className={`nav__toggle ${isMobileMenuOpen ? 'nav__toggle--open' : ''}`}
                    onClick={toggleMobileMenu}
                    aria-expanded={isMobileMenuOpen}
                    aria-controls="mobile-menu"
                    aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
                >
                    <span className="nav__toggle-bar" />
                    <span className="nav__toggle-bar" />
                    <span className="nav__toggle-bar" />
                </button>
            </div>

            {/* Mobile Menu Overlay */}
            <div
                id="mobile-menu"
                className={`nav__mobile ${isMobileMenuOpen ? 'nav__mobile--open' : ''}`}
                aria-hidden={!isMobileMenuOpen}
            >
                <nav role="navigation" aria-label="Mobile navigation">
                    <ul className="nav__mobile-list">
                        {navLinks.map(({ label, to }) => (
                            <li key={to} className="nav__mobile-item">
                                <Link
                                    to={to}
                                    className="nav__mobile-link"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    {label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>
        </header>
    )
}

export default Navigation
