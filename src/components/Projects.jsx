import { useMemo, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import { projectCategories, projects } from '../data/portfolio'

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const visibleProjects = useMemo(
    () => projects.filter((project) => activeCategory === 'All' || project.category === activeCategory),
    [activeCategory],
  )

  return (
    <section id="projects" className="projects-container">
      <h2 className="section-title">
        <span className="title-num">03.</span> Projects &amp; Work
      </h2>
      <p className="subtitle">A selection of web applications, systems, and personal projects.</p>
      <div className="filter-group" aria-label="Filter projects">
        {projectCategories.map((category) => (
          <button
            key={category}
            className={`filter-button ${activeCategory === category ? 'active' : ''}`}
            type="button"
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
          >
            {category}
          </button>
        ))}
      </div>
      <div className="project-grid">
        {visibleProjects.map(({ title, category, description, tags, href, link }) => (
          <article className="card project-card" key={title}>
            <span className="project-category">{category}</span>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="project-tags">
              {tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
            <a className="project-link" href={href} target="_blank" rel="noopener noreferrer">
              {link} <ArrowUpRight size={15} />
            </a>
          </article>
        ))}
      </div>
    </section>
  )
}

export default Projects
