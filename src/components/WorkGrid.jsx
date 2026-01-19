import './WorkGrid.css'

/**
 * WorkGrid - Asymmetric modular grid showcasing featured projects
 * 
 * Uses CSS Grid with varying column spans for visual hierarchy.
 * First project is featured (larger), followed by secondary items.
 */

// Placeholder project data - will be replaced with real case studies
const projects = [
    {
        id: 'project-1',
        title: 'Enterprise Rebrand',
        category: 'Brand Strategy',
        description: 'Unified a fragmented global identity into a cohesive visual system.',
        featured: true,
    },
    {
        id: 'project-2',
        title: 'Product Launch',
        category: 'Content Strategy',
        description: 'Storytelling that drove 2M impressions in 48 hours.',
        featured: false,
    },
    {
        id: 'project-3',
        title: 'Internal Comms Overhaul',
        category: 'UX Writing',
        description: 'Reduced support tickets 40% through clearer documentation.',
        featured: false,
    },
    {
        id: 'project-4',
        title: 'Design System',
        category: 'Design Ops',
        description: 'Scalable components adopted across 12 product teams.',
        featured: false,
    },
]

const WorkGrid = () => {
    return (
        <section id="work" className="work-grid" aria-labelledby="work-heading">
            <div className="work-grid__container">
                {/* Section header */}
                <header className="work-grid__header">
                    <h2 id="work-heading" className="work-grid__title">
                        Selected Work
                    </h2>
                    <p className="work-grid__subtitle">
                        Case studies in strategic design and content transformation.
                    </p>
                </header>

                {/* Project grid */}
                <div className="work-grid__grid">
                    {projects.map((project) => (
                        <article
                            key={project.id}
                            className={`work-grid__item ${project.featured ? 'work-grid__item--featured' : ''}`}
                        >
                            {/* Placeholder image area */}
                            <div className="work-grid__image" aria-hidden="true">
                                <div className="work-grid__image-placeholder">
                                    <span className="work-grid__image-label">Coming Soon</span>
                                </div>
                            </div>

                            {/* Project info */}
                            <div className="work-grid__content">
                                <span className="work-grid__category">{project.category}</span>
                                <h3 className="work-grid__project-title">{project.title}</h3>
                                <p className="work-grid__description">{project.description}</p>

                                <a
                                    href={`#${project.id}`}
                                    className="work-grid__link"
                                    aria-label={`View ${project.title} case study`}
                                >
                                    View Case Study
                                    <span className="work-grid__link-arrow" aria-hidden="true">→</span>
                                </a>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    )
}

export default WorkGrid
