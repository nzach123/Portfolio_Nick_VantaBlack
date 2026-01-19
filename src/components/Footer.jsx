import './Footer.css'

/**
 * Footer - Site footer with navigation, social links, and copyright
 * 
 * Maintains visual consistency with asymmetric layout pattern.
 */
const Footer = () => {
    const currentYear = new Date().getFullYear()

    const navLinks = [
        { label: 'Work', href: '#work' },
        { label: 'About', href: '#about' },
        { label: 'Contact', href: '#contact' },
    ]

    const socialLinks = [
        { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'Li' },
        { label: 'Dribbble', href: 'https://dribbble.com', icon: 'Dr' },
        { label: 'Twitter', href: 'https://twitter.com', icon: 'Tw' },
    ]

    return (
        <footer className="footer" role="contentinfo">
            <div className="footer__container">
                {/* Top section with logo and nav */}
                <div className="footer__top">
                    {/* Logo */}
                    <a href="/" className="footer__logo" aria-label="Nick VantaBlack - Home">
                        <span className="footer__logo-text">NVB</span>
                    </a>

                    {/* Navigation */}
                    <nav className="footer__nav" aria-label="Footer navigation">
                        <ul className="footer__nav-list">
                            {navLinks.map(({ label, href }) => (
                                <li key={href}>
                                    <a href={href} className="footer__nav-link">
                                        {label}
                                    </a>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    {/* Social links */}
                    <div className="footer__social">
                        {socialLinks.map(({ label, href, icon }) => (
                            <a
                                key={label}
                                href={href}
                                className="footer__social-link"
                                aria-label={label}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                <span className="footer__social-icon">{icon}</span>
                            </a>
                        ))}
                    </div>
                </div>

                {/* Divider */}
                <hr className="footer__divider" />

                {/* Bottom section with copyright */}
                <div className="footer__bottom">
                    <p className="footer__copyright">
                        © {currentYear} Nick VantaBlack. All rights reserved.
                    </p>
                    <p className="footer__tagline">
                        Cutting through the noise.
                    </p>
                </div>
            </div>
        </footer>
    )
}

export default Footer
