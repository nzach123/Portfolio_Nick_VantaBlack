import { Link } from 'react-router-dom'
import './WorkPage.css'

/**
 * WorkPage - Gallery index of all case studies
 * 
 * Displays all projects with filtering capability (future)
 * and links to individual case study pages.
 */

// Project data - will be moved to a data file later
const projects = [
    {
        id: 'enterprise-rebrand',
        title: 'Enterprise Rebrand',
        category: 'Brand Strategy',
        description: 'Unified a fragmented global identity into a cohesive visual system serving 50,000+ employees.',
        year: '2024',
        metrics: ['12 markets aligned', '40% faster time-to-publish', '95% adoption rate'],
    },
    {
        id: 'neobank-mobile-app',
        title: 'NeoBank Mobile Experience',
        category: 'Product Design',
        description: 'Redefining financial wellness for Gen Z through gamified interaction patterns and dopamine-driven UI.',
        year: '2023',
        metrics: ['+140% DAU', '-20% Churn', '4.8 App Store Rating'],
    },
    {
        id: 'saas-analytics-dashboard',
        title: 'Nexus Analytics Dashboard',
        category: 'UX/UI Design',
        description: 'Transforming petabytes of raw server logs into actionable C-suite insights via natural language queries.',
        year: '2023',
        metrics: ['15m Time-to-Report', '$4.2M New Revenue', 'WCAG 2.1 AA Compliant'],
    },
    {
        id: 'luxury-ecomm-platform',
        title: 'Aura Luxury Fashion',
        category: 'Web Design & Dev',
        description: 'A WebGL-powered immersive shopping experience for high-street fashion mimicking physical retail pacing.',
        year: '2024',
        metrics: ['300% Session Duration', 'Double Conversion', 'Site of the Day'],
    },
]

const WorkPage = () => {
    return (
        <article className="work-page">
            {/* Header */}
            <header className="work-page__header">
                <div className="container">
                    <p className="work-page__eyebrow">Case Studies</p>
                    <h1 className="work-page__title">Selected Work</h1>
                    <p className="work-page__intro">
                        Each project follows the same principle: cut through complexity,
                        find the signal, and deliver measurable results.
                    </p>
                </div>
            </header>

            {/* Project list */}
            <section className="work-page__list">
                <div className="container">
                    {projects.map((project, index) => (
                        <Link
                            key={project.id}
                            to={`/work/${project.id}`}
                            className="work-page__item"
                        >
                            <div className="work-page__item-content">
                                <span className="work-page__item-number">
                                    {String(index + 1).padStart(2, '0')}
                                </span>
                                <div className="work-page__item-info">
                                    <span className="work-page__item-category">{project.category}</span>
                                    <h2 className="work-page__item-title">{project.title}</h2>
                                    <p className="work-page__item-description">{project.description}</p>
                                </div>
                            </div>
                            <div className="work-page__item-meta">
                                <span className="work-page__item-year">{project.year}</span>
                                <span className="work-page__item-arrow" aria-hidden="true">→</span>
                            </div>
                        </Link>
                    ))}
                </div>
            </section>
        </article>
    )
}

export default WorkPage
