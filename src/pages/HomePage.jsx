import Hero from '../components/Hero'
import WorkGrid from '../components/WorkGrid'

/**
 * HomePage - Landing page with Hero and Work sections
 * 
 * This is the main entry point showcasing the Value Prop
 * and featured work samples.
 */
const HomePage = () => {
    return (
        <>
            <Hero />
            <WorkGrid />

            {/* About Teaser - links to full About page */}
            <section id="about" className="section" aria-labelledby="about-heading">
                <div className="container">
                    <h2 id="about-heading">About</h2>
                    <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)', maxWidth: '50ch' }}>
                        A Senior Designer and Content Strategist who transforms corporate complexity
                        into content that connects.
                    </p>
                    <a
                        href="/about"
                        className="text-link"
                        style={{
                            display: 'inline-block',
                            marginTop: 'var(--space-3)',
                            color: 'var(--color-accent)',
                            fontWeight: 600
                        }}
                    >
                        Learn more →
                    </a>
                </div>
            </section>

            {/* Contact CTA */}
            <section id="contact" className="section" aria-labelledby="contact-heading">
                <div className="container">
                    <h2 id="contact-heading">Let's Connect</h2>
                    <p style={{ color: 'var(--color-text-secondary)', marginTop: 'var(--space-2)', maxWidth: '50ch' }}>
                        Ready to cut through the noise? Let's talk about your next project.
                    </p>
                    <a
                        href="mailto:hello@nickvantablack.com"
                        className="hero__cta hero__cta--primary"
                        style={{ display: 'inline-flex', marginTop: 'var(--space-4)' }}
                    >
                        Get in Touch
                    </a>
                </div>
            </section>
        </>
    )
}

export default HomePage
