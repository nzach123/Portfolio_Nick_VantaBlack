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
        id: 'product-launch',
        title: 'Product Launch Campaign',
        category: 'Content Strategy',
        description: 'Storytelling that drove 2M impressions in 48 hours for a fintech startup launch.',
        year: '2023',
        metrics: ['2M+ impressions', '48hr viral cycle', '8x engagement vs benchmark'],
    },
    {
        id: 'internal-comms',
        title: 'Internal Comms Overhaul',
        category: 'UX Writing',
        description: 'Reduced support tickets 40% through clearer documentation and information architecture.',
        year: '2023',
        metrics: ['40% fewer tickets', '3x faster onboarding', 'NPS +25 points'],
    },
    {
        id: 'design-system',
        title: 'Design System Scale',
        category: 'Design Ops',
        description: 'Built and scaled a component library adopted across 12 product teams.',
        year: '2022',
        metrics: ['12 teams', '200+ components', '60% dev time saved'],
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
