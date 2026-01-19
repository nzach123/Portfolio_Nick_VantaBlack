import { useParams, Link } from 'react-router-dom'
import { useEffect, useRef, useState } from 'react'
import './CaseStudy.css'

/**
 * CaseStudy - Individual project deep-dive using STAR method
 * 
 * Narrative arc:
 * 1. Challenge - The problem
 * 2. Insight - The strategic pivot ("Aha!" moment)
 * 3. Execution - The craft
 * 4. Result - Hard data/metrics
 * 
 * Balance: 40% text / 60% visual descriptions
 */

// Project data - will be moved to a data file or CMS
const caseStudies = {
    'enterprise-rebrand': {
        title: 'Enterprise Rebrand',
        category: 'Brand Strategy',
        year: '2024',
        client: 'Global Financial Services Corp',
        duration: '8 months',
        role: 'Lead Designer & Content Strategist',

        // Hero
        heroSubtitle: 'Unifying a fragmented global identity into a cohesive visual system.',

        // STAR Method content
        challenge: {
            title: 'The Challenge',
            content: `A Fortune 500 financial services company had grown through acquisition, 
        leaving them with 12 different brand expressions across global markets. 
        Employees didn't know which logo to use. Customers didn't recognize the brand. 
        Leadership was losing millions on inconsistent marketing materials.`,
            stats: [
                { value: '12', label: 'Disconnected brand identities' },
                { value: '$2.3M', label: 'Annual waste on brand confusion' },
                { value: '23%', label: 'Employee brand recognition' },
            ],
        },

        insight: {
            title: 'The Insight',
            content: `The problem wasn't the logo—it was trust. Each regional team had built 
        their own identity because headquarters had never given them tools they could 
        actually use. The solution wasn't enforcement; it was empowerment.`,
            quote: {
                text: '"We realized we weren\'t just designing a brand system. We were designing trust."',
                author: 'Nick VantaBlack',
            },
        },

        execution: {
            title: 'The Execution',
            phases: [
                {
                    name: 'Discovery',
                    description: 'Interviewed 48 stakeholders across 8 markets to understand pain points.',
                },
                {
                    name: 'Systems Design',
                    description: 'Built a modular identity system with flexible components for regional adaptation.',
                },
                {
                    name: 'Tooling',
                    description: 'Created self-serve brand assets in Figma with automatic export pipelines.',
                },
                {
                    name: 'Rollout',
                    description: 'Phased launch with regional champions and real-time feedback loops.',
                },
            ],
        },

        result: {
            title: 'The Result',
            content: `Within 6 months of launch, the new brand system was adopted across all 12 markets. 
        Employee brand recognition jumped from 23% to 95%. Marketing teams reported 40% faster 
        time-to-publish for campaign materials.`,
            stats: [
                { value: '95%', label: 'Brand adoption rate' },
                { value: '40%', label: 'Faster time-to-publish' },
                { value: '$1.8M', label: 'Annual savings' },
            ],
        },
    },
    // Add more case studies here...
}

// IntersectionObserver hook for scroll animations
const useScrollReveal = () => {
    const [visibleSections, setVisibleSections] = useState(new Set())
    const observerRef = useRef(null)

    useEffect(() => {
        observerRef.current = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        setVisibleSections((prev) => new Set([...prev, entry.target.id]))
                    }
                })
            },
            { threshold: 0.15, rootMargin: '-50px' }
        )

        return () => observerRef.current?.disconnect()
    }, [])

    const registerSection = (element) => {
        if (element && observerRef.current) {
            observerRef.current.observe(element)
        }
    }

    return { visibleSections, registerSection }
}

const CaseStudy = () => {
    const { id } = useParams()
    const study = caseStudies[id]
    const { visibleSections, registerSection } = useScrollReveal()

    if (!study) {
        return (
            <div className="case-study case-study--not-found">
                <div className="container">
                    <h1>Case Study Not Found</h1>
                    <p>This project doesn't exist yet.</p>
                    <Link to="/work" className="hero__cta hero__cta--primary">
                        View All Work
                    </Link>
                </div>
            </div>
        )
    }

    return (
        <article className="case-study">
            {/* Hero */}
            <header className="case-study__hero">
                <div className="container">
                    <Link to="/work" className="case-study__back">
                        ← All Work
                    </Link>
                    <span className="case-study__category">{study.category}</span>
                    <h1 className="case-study__title">{study.title}</h1>
                    <p className="case-study__subtitle">{study.heroSubtitle}</p>

                    {/* Meta */}
                    <div className="case-study__meta">
                        <div className="case-study__meta-item">
                            <span className="case-study__meta-label">Client</span>
                            <span className="case-study__meta-value">{study.client}</span>
                        </div>
                        <div className="case-study__meta-item">
                            <span className="case-study__meta-label">Duration</span>
                            <span className="case-study__meta-value">{study.duration}</span>
                        </div>
                        <div className="case-study__meta-item">
                            <span className="case-study__meta-label">Role</span>
                            <span className="case-study__meta-value">{study.role}</span>
                        </div>
                        <div className="case-study__meta-item">
                            <span className="case-study__meta-label">Year</span>
                            <span className="case-study__meta-value">{study.year}</span>
                        </div>
                    </div>
                </div>
            </header>

            {/* STAR Method Sections */}

            {/* 1. Challenge */}
            <section
                id="challenge"
                ref={registerSection}
                className={`case-study__section case-study__section--challenge ${visibleSections.has('challenge') ? 'is-visible' : ''
                    }`}
            >
                <div className="container">
                    <div className="case-study__section-grid">
                        <div className="case-study__section-content">
                            <span className="case-study__section-label">01</span>
                            <h2 className="case-study__section-title">{study.challenge.title}</h2>
                            <p className="case-study__section-text">{study.challenge.content}</p>
                        </div>
                        <div className="case-study__stats">
                            {study.challenge.stats.map((stat, i) => (
                                <div key={i} className="case-study__stat">
                                    <span className="case-study__stat-value">{stat.value}</span>
                                    <span className="case-study__stat-label">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* 2. Insight */}
            <section
                id="insight"
                ref={registerSection}
                className={`case-study__section case-study__section--insight ${visibleSections.has('insight') ? 'is-visible' : ''
                    }`}
            >
                <div className="container">
                    <div className="case-study__section-content case-study__section-content--centered">
                        <span className="case-study__section-label">02</span>
                        <h2 className="case-study__section-title">{study.insight.title}</h2>
                        <p className="case-study__section-text">{study.insight.content}</p>

                        {study.insight.quote && (
                            <blockquote className="case-study__quote">
                                <p>{study.insight.quote.text}</p>
                                <cite>— {study.insight.quote.author}</cite>
                            </blockquote>
                        )}
                    </div>
                </div>
            </section>

            {/* 3. Execution */}
            <section
                id="execution"
                ref={registerSection}
                className={`case-study__section case-study__section--execution ${visibleSections.has('execution') ? 'is-visible' : ''
                    }`}
            >
                <div className="container">
                    <span className="case-study__section-label">03</span>
                    <h2 className="case-study__section-title">{study.execution.title}</h2>

                    <div className="case-study__phases">
                        {study.execution.phases.map((phase, i) => (
                            <div key={i} className="case-study__phase">
                                <span className="case-study__phase-number">{String(i + 1).padStart(2, '0')}</span>
                                <h3 className="case-study__phase-name">{phase.name}</h3>
                                <p className="case-study__phase-description">{phase.description}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* 4. Result */}
            <section
                id="result"
                ref={registerSection}
                className={`case-study__section case-study__section--result ${visibleSections.has('result') ? 'is-visible' : ''
                    }`}
            >
                <div className="container">
                    <div className="case-study__section-grid">
                        <div className="case-study__section-content">
                            <span className="case-study__section-label">04</span>
                            <h2 className="case-study__section-title">{study.result.title}</h2>
                            <p className="case-study__section-text">{study.result.content}</p>
                        </div>
                        <div className="case-study__stats case-study__stats--result">
                            {study.result.stats.map((stat, i) => (
                                <div key={i} className="case-study__stat">
                                    <span className="case-study__stat-value">{stat.value}</span>
                                    <span className="case-study__stat-label">{stat.label}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </section>

            {/* Navigation to next project */}
            <nav className="case-study__nav">
                <div className="container">
                    <Link to="/work" className="case-study__nav-link">
                        <span className="case-study__nav-label">All Projects</span>
                        <span className="case-study__nav-arrow">→</span>
                    </Link>
                </div>
            </nav>
        </article>
    )
}

export default CaseStudy
