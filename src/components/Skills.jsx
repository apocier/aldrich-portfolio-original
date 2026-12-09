import { Code2, Cpu, Handshake, Wrench } from 'lucide-react'
import { skillGroups } from '../data/portfolio'

const skillIcons = [Wrench, Code2, Cpu, Handshake]

function Skills() {
  return (
    <section id="skills" className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
      <div className="max-w-2xl">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">02 / Technical &amp; soft skills</p>
        <h2 className="mt-5 font-display text-4xl font-bold tracking-[-0.06em] sm:text-5xl">
          A toolkit built
          <br />
          <span className="text-muted">by doing.</span>
        </h2>
        <p className="mt-4 max-w-xl text-sm leading-7 text-muted">
          Skills and tools I&apos;ve been building through projects, coursework, and plenty of tinkering.
        </p>
      </div>
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {skillGroups.map(({ name, description, skills }, index) => {
          const Icon = skillIcons[index]

          return (
            <article
              key={name}
              className="rounded-2xl border border-ink/[0.08] bg-white/70 p-5 transition hover:-translate-y-1 hover:border-crimson/30 dark:border-white/10 dark:bg-white/[0.035] dark:hover:border-soft-pink/30"
            >
              <div className="mb-5 flex h-10 w-10 items-center justify-center rounded-xl bg-crimson/10 text-crimson dark:bg-soft-pink/10 dark:text-soft-pink">
                <Icon size={20} />
              </div>
              <h3 className="font-display text-base font-bold">{name}</h3>
              <p className="mt-2 min-h-[66px] text-sm leading-6 text-muted">{description}</p>
              <ul className="mt-4 space-y-2 border-t border-ink/5 pt-4 dark:border-white/10">
                {skills.map((skill) => (
                  <li key={skill} className="flex items-start gap-2 text-xs leading-5 text-muted">
                    <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-crimson dark:bg-soft-pink" />
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default Skills
