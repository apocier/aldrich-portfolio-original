import { useMemo, useState } from 'react'
import { ArrowUpRight, ExternalLink, Layers3 } from 'lucide-react'
import { projectCategories, projects } from '../data/portfolio'

function Projects() {
  const [activeCategory, setActiveCategory] = useState('All')
  const visibleProjects = useMemo(
    () => projects.filter((project) => activeCategory === 'All' || project.category === activeCategory),
    [activeCategory],
  )

  return (
    <section id="projects" className="border-y border-ink/5 bg-white/55 dark:border-white/10 dark:bg-white/[0.025]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="flex flex-col justify-between gap-8 sm:flex-row sm:items-end">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">03 / Selected work</p>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-[-0.06em] sm:text-5xl">
            Built to solve
            <br className="sm:hidden" /> real problems<span className="text-crimson dark:text-soft-pink">.</span>
          </h2>
          <p className="mt-4 max-w-md text-sm leading-7 text-muted">
            Web applications, systems experiments, and the portfolio you&apos;re looking at now.
          </p>
        </div>
        <div className="flex flex-wrap gap-2" aria-label="Filter projects">
          {projectCategories.map((category) => (
            <button
              key={category}
              type="button"
              className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                activeCategory === category
                  ? 'bg-crimson text-white'
                  : 'border border-ink/10 text-muted hover:border-crimson/40 dark:border-white/10 dark:hover:border-soft-pink/40'
              }`}
              onClick={() => setActiveCategory(category)}
              aria-pressed={activeCategory === category}
            >
              {category}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map(({ title, category, description, tags, art, number, href, linkLabel }) => (
          <article
            key={title}
            className="group overflow-hidden rounded-[1.6rem] border border-ink/[0.08] bg-white/80 transition duration-300 hover:-translate-y-1 hover:border-crimson/25 hover:shadow-[0_20px_55px_rgba(30,10,30,0.1)] dark:border-white/10 dark:bg-[#101321]/75 dark:hover:border-soft-pink/25 dark:hover:shadow-black/30"
          >
            <div className={`relative h-52 overflow-hidden ${art}`}>
              <span className="absolute left-5 top-5 rounded-full border border-white/15 bg-black/20 px-3 py-1 font-mono text-[10px] text-white/70">
                PROJECT / {number}
              </span>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="relative flex h-28 w-28 items-center justify-center rounded-[2rem] border border-white/15 bg-white/[0.06] text-white/80 shadow-2xl backdrop-blur transition duration-500 group-hover:rotate-6 group-hover:scale-105">
                  <Layers3 size={36} strokeWidth={1.2} />
                  <span className="absolute -right-4 -top-3 h-6 w-6 rounded-full border border-white/20 bg-white/10" />
                  <span className="absolute -bottom-3 -left-4 h-10 w-10 rounded-xl border border-white/15 bg-crimson/80" />
                </div>
              </div>
              <span className="absolute bottom-4 right-4 rounded-full bg-black/30 px-3 py-1.5 font-mono text-[10px] text-white/80 backdrop-blur">
                {category}
              </span>
            </div>
            <div className="p-6">
              <div className="flex items-start justify-between gap-4">
                <h3 className="font-display text-lg font-bold tracking-tight">{title}</h3>
                <a
                  href={href}
                  target="_blank"
                  rel="noreferrer"
                  className="rounded-full border border-ink/10 p-2 text-muted transition hover:border-crimson hover:text-crimson dark:border-white/10 dark:hover:border-soft-pink dark:hover:text-soft-pink"
                  aria-label={`${linkLabel}: ${title}`}
                  title={linkLabel}
                >
                  <ExternalLink size={16} />
                </a>
              </div>
              <p className="mt-3 min-h-[72px] text-sm leading-6 text-muted">{description}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {tags.map((tag) => (
                  <span key={tag} className="rounded-md bg-ink/[0.045] px-2.5 py-1.5 font-mono text-[10px] text-muted dark:bg-white/[0.06]">
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>
      <p className="mt-6 flex items-center justify-center gap-2 text-center font-mono text-[10px] tracking-wide text-muted">
        <ArrowUpRight size={13} /> MORE PROJECTS AND NOTES ON GITHUB
      </p>
      </div>
    </section>
  )
}

export default Projects
