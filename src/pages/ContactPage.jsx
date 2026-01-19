import { useState } from 'react'
import './ContactPage.css'

const ContactPage = () => {
    const [copied, setCopied] = useState(false)
    const email = "hello@nickvantablack.com"

    const handleCopy = () => {
        navigator.clipboard.writeText(email)
        setCopied(true)
        setTimeout(() => setCopied(false), 2000)
    }

    return (
        <article className="contact-page">
            <div className="container">
                <header className="contact-page__header">
                    <h1 className="contact-page__title">Let's Connect</h1>
                    <p className="contact-page__subtitle">
                        Available for freelance projects and strategic consulting.
                        Currently seeking opportunities for Q3 2024.
                    </p>
                </header>

                <div className="contact-page__content">
                    <div className="contact-page__card">
                        <span className="contact-page__label">Email</span>
                        <div className="contact-page__email-wrapper">
                            <a href={`mailto:${email}`} className="contact-page__link">
                                {email}
                            </a>
                            <button
                                className={`contact-page__copy ${copied ? 'is-copied' : ''}`}
                                onClick={handleCopy}
                                aria-label="Copy email address"
                            >
                                {copied ? 'Copied' : 'Copy'}
                            </button>
                        </div>
                    </div>

                    <div className="contact-page__links">
                        <div className="contact-page__card">
                            <span className="contact-page__label">Social</span>
                            <nav className="contact-page__social">
                                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="contact-page__link">LinkedIn ↗</a>
                                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="contact-page__link">Twitter ↗</a>
                                <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="contact-page__link">GitHub ↗</a>
                            </nav>
                        </div>
                    </div>
                </div>
            </div>
        </article>
    )
}

export default ContactPage
