import './AboutPage.css'

/**
 * AboutPage - Full biography and philosophy
 * 
 * Tells the story of the designer with personality
 * while maintaining professional authority.
 */
const AboutPage = () => {
    return (
        <article className="about-page">
            {/* Hero area */}
            <header className="about-page__header">
                <div className="container">
                    <p className="about-page__eyebrow">About</p>
                    <h1 className="about-page__title">
                        The story behind<br />
                        <span className="about-page__title-accent">the work.</span>
                    </h1>
                </div>
            </header>

            {/* Main content */}
            <section className="about-page__content">
                <div className="container">
                    <div className="about-page__grid">
                        {/* Bio column */}
                        <div className="about-page__bio">
                            <h2 className="about-page__section-title">Background</h2>
                            <p>
                                I'm a Senior Designer and Content Strategist with over a decade of experience
                                transforming how organizations communicate—internally and externally.
                            </p>
                            <p>
                                My work sits at the intersection of design systems, content strategy, and
                                brand narrative. I believe the best design is invisible: it removes friction,
                                creates clarity, and lets the message shine.
                            </p>
                            <p>
                                Before going independent, I led design and content initiatives at Fortune 500
                                companies, helping teams move from chaos to clarity at scale.
                            </p>

                            <h2 className="about-page__section-title">Philosophy</h2>
                            <p>
                                <strong>Complexity is the enemy.</strong> Every project I take on starts with
                                the same question: "What's the simplest path to understanding?" I cut through
                                organizational noise to find the signal that matters.
                            </p>
                            <p>
                                I believe in design that respects attention—yours and your audience's.
                                No fluff, no filler. Just clear, compelling work that drives results.
                            </p>
                        </div>

                        {/* Skills column */}
                        <aside className="about-page__skills">
                            <h2 className="about-page__section-title">Expertise</h2>

                            <div className="about-page__skill-group">
                                <h3 className="about-page__skill-category">Strategy</h3>
                                <ul className="about-page__skill-list">
                                    <li>Content Strategy</li>
                                    <li>Brand Narrative</li>
                                    <li>Information Architecture</li>
                                    <li>UX Writing</li>
                                </ul>
                            </div>

                            <div className="about-page__skill-group">
                                <h3 className="about-page__skill-category">Design</h3>
                                <ul className="about-page__skill-list">
                                    <li>Design Systems</li>
                                    <li>Visual Design</li>
                                    <li>Prototyping</li>
                                    <li>Design Ops</li>
                                </ul>
                            </div>

                            <div className="about-page__skill-group">
                                <h3 className="about-page__skill-category">Tools</h3>
                                <ul className="about-page__skill-list">
                                    <li>Figma</li>
                                    <li>Notion</li>
                                    <li>React</li>
                                    <li>Webflow</li>
                                </ul>
                            </div>
                        </aside>
                    </div>
                </div>
            </section>

            {/* CTA */}
            <section className="about-page__cta">
                <div className="container">
                    <h2>Ready to work together?</h2>
                    <p>Let's discuss how I can help your organization cut through the noise.</p>
                    <a href="mailto:hello@nickvantablack.com" className="hero__cta hero__cta--primary">
                        Get in Touch
                    </a>
                </div>
            </section>
        </article>
    )
}

export default AboutPage
