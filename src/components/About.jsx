import { ArrowUpRight, Lightbulb, Wrench } from 'lucide-react'
import { skills } from '../data/portfolio'

function About() {
  return (
    <section id="about" className="border-y border-ink/5 bg-white/55 dark:border-white/10 dark:bg-white/[0.025]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-32">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">01 / About me</p>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-[-0.06em] sm:text-5xl">
            Curious by nature.
            <br />
            <span className="text-muted">Hands-on by default.</span>
          </h2>
        </div>
        <div>
          <p className="text-base leading-8 text-muted sm:text-lg">
            I&apos;m Aldrich Jarl Ocier, a 20-year-old BSIT student who enjoys tinkering with technology and figuring things out one
            experiment at a time. I&apos;m building my skills in design and development, and this portfolio is where I&apos;ll share
            what I make along the way.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-ink/[0.08] bg-paper p-5 dark:border-white/10 dark:bg-white/[0.035]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-lime/20 text-ink dark:text-lime">
                <Lightbulb size={20} />
              </div>
              <h3 className="font-display text-sm font-bold">Always exploring</h3>
              <p className="mt-2 text-sm leading-6 text-muted">New tools, new ideas, and new ways to make things better.</p>
            </div>
            <div className="rounded-2xl border border-ink/[0.08] bg-paper p-5 dark:border-white/10 dark:bg-white/[0.035]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-[#b9a8ff]/20 text-[#7660c4] dark:text-[#c0b2ff]">
                <Wrench size={20} />
              </div>
              <h3 className="font-display text-sm font-bold">Learn by making</h3>
              <p className="mt-2 text-sm leading-6 text-muted">The best way I learn is to get my hands on a real project.</p>
            </div>
          </div>
          <div className="mt-10">
            <div className="mb-4 flex items-center justify-between">
              <h3 className="font-display text-lg font-bold">Tools in my toolkit</h3>
              <span className="font-mono text-[10px] uppercase tracking-wider text-muted">Learning in progress</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {skills.map(({ name, level }) => (
                <span
                  key={name}
                  title={level}
                  className="rounded-full border border-ink/10 px-3.5 py-2 text-xs font-medium text-muted transition hover:border-lime hover:text-ink dark:border-white/10 dark:hover:text-white"
                >
                  {name}
                </span>
              ))}
            </div>
          </div>
          <a
            href="#projects"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-[#718c30] dark:text-white dark:hover:text-lime"
          >
            See what I&apos;m working on <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
