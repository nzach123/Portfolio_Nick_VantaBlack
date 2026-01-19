import './Hero.css'

/**
 * Hero - Full viewport opening statement with Value Prop and CTAs
 * 
 * Asymmetric layout that pushes content left for visual tension.
 * Uses semantic heading hierarchy (H1 for main title).
 */
const Hero = () => {
    return (
        <section className="hero" aria-labelledby="hero-heading">
            <div className="hero__container">
                {/* Eyebrow - establishes credibility */}
                <p className="hero__eyebrow">
                    Senior Designer • Content Strategist
                </p>

                {/* Main headline - the name */}
                <h1 id="hero-heading" className="hero__title">
                    Nick <br />
                    <span className="hero__title-accent">VantaBlack</span>
                </h1>

                {/* Value Proposition */}
                <p className="hero__value-prop">
                    I transform corporate complexity into content that connects
                    — inside and out, and cuts through the noise.
                </p>

                {/* Call to Actions */}
                <div className="hero__ctas">
                    <a href="#work" className="hero__cta hero__cta--primary">
                        View Work
                    </a>
                    <a href="#contact" className="hero__cta hero__cta--secondary">
                        Get in Touch
                    </a>
                </div>
            </div>

            {/* Scroll indicator */}
            <div className="hero__scroll-indicator" aria-hidden="true">
                <span className="hero__scroll-text">Scroll</span>
                <span className="hero__scroll-line" />
            </div>
        </section>
    )
}

export default Hero
