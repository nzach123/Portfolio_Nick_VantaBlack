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
    'neobank-mobile-app': {
        title: 'NeoBank Mobile Experience',
        category: 'Product Design',
        year: '2023',
        client: 'Nova Future Finance',
        duration: '6 months',
        role: 'Lead Product Designer',
        heroSubtitle: 'Redefining financial wellness for Gen Z through gamified interaction patterns.',
        challenge: {
            title: 'The Challenge',
            content: `Nova's user retention was plummeting after day 30. Users found the interface "cold" and "intimidating." 
            The goal was to increase DAU (Daily Active Users) and reduce churn by making finance feel approachable, not administrative.`,
            stats: [
                { value: '45%', label: 'Day-30 Churn Rate' },
                { value: '1.2', label: ' Avg. Sessions / Week' },
                { value: 'NPS -10', label: 'Customer Sentiment' }
            ]
        },
        insight: {
            title: 'The Insight',
            content: `Gen Z doesn't want "banking"; they want "progress." We pivoted from showing transactional lists to visual progress loops. 
            Financial health became a game of leveling up, not a chore of balancing books.`,
            quote: {
                text: '"Finance is stressful. The interface should be the dopamine hit that counteracts that stress."',
                author: 'Nick VantaBlack'
            }
        },
        execution: {
            title: 'The Execution',
            phases: [
                { name: 'Behavioral Research', description: 'Mapped dopamine triggers in popular gaming apps to apply to saving habits.' },
                { name: 'Motion Design', description: 'Created a proprietary motion library "FluidFinance" for buttery smooth transaction feedback.' },
                { name: 'Prototyping', description: 'Built fully interactive framer prototypes to test gestural navigation patterns.' },
                { name: 'Design System', description: 'Extended atomic design system to incude "Mood Modes" (Dark/Light/Focus).' }
            ]
        },
        result: {
            title: 'The Result',
            content: `The redesign launched to critical acclaim on the App Store (featured "App of the Day"). 
            Retention stabilized, and users began opening the app just to check their "Financial Health Score" animations.`,
            stats: [
                { value: '+140%', label: 'Increase in DAU' },
                { value: '4.8/5', label: 'App Store Rating' },
                { value: '-20%', label: 'Churn Reduction' }
            ]
        }
    },
    'saas-analytics-dashboard': {
        title: 'Nexus Analytics Dashboard',
        category: 'UX/UI Design',
        year: '2023',
        client: 'Nexus Data Systems',
        duration: '4 months',
        role: 'Senior UI Designer',
        heroSubtitle: 'Transforming petabytes of raw server logs into actionable C-suite insights.',
        challenge: {
            title: 'The Challenge',
            content: `Nexus had the most powerful data engine in the industry but the worst UI. 
            Enterprise clients were cancelling contracts because they couldn't figure out how to generate simple reports without SQL knowledge.`,
            stats: [
                { value: '$40k', label: 'Avg Contract Value' },
                { value: '12%', label: 'Churn due to UX' },
                { value: '6h', label: 'Avg time to report' }
            ]
        },
        insight: {
            title: 'The Insight',
            content: `Data isn't the product; decisions are the product. We flipped the hierarchy: insights first, exploration second, raw data last. 
            We created "Sentence-based Queries" allowing users to build reports using natural language structures.`,
            quote: {
                text: '"Stop showing me rows. Show me what I need to fire or hire tomorrow."',
                author: 'Client CTO'
            }
        },
        execution: {
            title: 'The Execution',
            phases: [
                { name: 'Information Architecture', description: 'Restructured 400+ navigation items into 4 distinct workflows.' },
                { name: 'Data Visualization', description: 'Designed a custom D3.js chart library optimized for dark-mode data density.' },
                { name: 'Accessibility', description: 'Ensured WCAG 2.1 AA compliance for government contract eligibility.' },
                { name: 'Component Library', description: 'Built "NexusUI" React component library for rapid future feature development.' }
            ]
        },
        result: {
            title: 'The Result',
            content: `The new dashboard reduced report generation time from hours to minutes. 
            Nexus secured 3 major government contracts thanks to the new accessibility compliance and usability score.`,
            stats: [
                { value: '15m', label: 'Time to Report (was 6h)' },
                { value: '$4.2M', label: 'New Gov Contracts' },
                { value: '0', label: 'Support tickets re: "How to"' }
            ]
        }
    },
    'luxury-ecomm-platform': {
        title: 'Aura Luxury Fashion',
        category: 'Web Design & Dev',
        year: '2024',
        client: 'Aura Maison',
        duration: '5 months',
        role: 'Creative Developer',
        heroSubtitle: 'A WebGL-powered immersive shopping experience for high-street fashion.',
        challenge: {
            title: 'The Challenge',
            content: `E-commerce grids are boring. Aura wanted their digital store to feel like their physical flagship in Paris: 
            artistic, fluid, and exclusive. Standard Shopify templates were not an option.`,
            stats: [
                { value: '0.8%', label: 'Conversion Rate' },
                { value: '30s', label: 'Avg Session Duration' },
                { value: '90%', label: 'Mobile Traffic' }
            ]
        },
        insight: {
            title: 'The Insight',
            content: `Luxury is about pacing. Standard e-comm rushes you to checkout. We designed an experience that encourages 
            "digital loitering" using fluid shader transitions and infinite-scroll editorial layouts mixed with product.`,
            quote: {
                text: '"Make them forget they are shopping until they realize they must have it."',
                author: 'Creative Director'
            }
        },
        execution: {
            title: 'The Execution',
            phases: [
                { name: 'Tech Stack', description: 'Headless Shopify + Next.js + React Three Fiber (WebG) + GSAP.' },
                { name: 'WebGL Shaders', description: 'Custom cloth-simulation shaders on product hover states.' },
                { name: 'Performance', description: 'Optimized 4k video assets to load under 2s on 4G networks.' },
                { name: 'Interaction', description: 'Smooth-scroll navigation with parallax image reveal effects.' }
            ]
        },
        result: {
            title: 'The Result',
            content: `Aura saw a 300% increase in session duration. Users were treating the site like a magazine. 
            Despite the "slower" pace, conversion rate doubled because brand affinity skyrocketed.`,
            stats: [
                { value: '2.4%', label: 'Conversion Rate' },
                { value: '3m+', label: 'Avg Session Duration' },
                { value: 'Awwwards', label: 'Site of the Day' }
            ]
        }
    },
}

// IntersectionObserver hook for scroll animations
const useScrollReveal = () => {
    const [visibleSections, setVisibleSections] = useState(new Set())
    const observerRef = useRef(null)
    const elementsRef = useRef(new Set())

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

        // Observe any elements that were registered before effect ran
        elementsRef.current.forEach(el => observerRef.current.observe(el))

        return () => {
            observerRef.current?.disconnect()
            observerRef.current = null
        }
    }, [])

    const registerSection = (element) => {
        if (element) {
            elementsRef.current.add(element)
            if (observerRef.current) {
                observerRef.current.observe(element)
            }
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
