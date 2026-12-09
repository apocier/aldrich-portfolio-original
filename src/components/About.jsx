import { ArrowUpRight, HardDrive, Server } from 'lucide-react'

function About() {
  return (
    <section id="about" className="border-y border-ink/5 bg-white/55 dark:border-white/10 dark:bg-white/[0.025]">
      <div className="mx-auto grid max-w-6xl gap-12 px-5 py-24 sm:px-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20 lg:py-32">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">01 / Profile overview</p>
          <h2 className="mt-5 font-display text-4xl font-bold tracking-[-0.06em] sm:text-5xl">
            From hardware
            <br />
            <span className="text-muted">to the cloud.</span>
          </h2>
        </div>
        <div>
          <p className="text-base leading-8 text-muted sm:text-lg">
            I&apos;m Aldrich Jarl Ocier, a 20-year-old Information Technology student at Asia Pacific College. I like understanding
            technology from the circuit board to the cloud interface, and learning by building, fixing, and experimenting.
          </p>
          <p className="mt-5 text-base leading-8 text-muted">
            I enjoy diagnosing electronics, repairing devices, and configuring Linux systems. I also build web applications,
            including a full-stack equipment reservation system with custom database workflows.
          </p>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-ink/[0.08] bg-paper p-5 dark:border-white/10 dark:bg-white/[0.035]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-crimson/10 text-crimson dark:bg-soft-pink/10 dark:text-soft-pink">
                <HardDrive size={20} />
              </div>
              <h3 className="font-display text-sm font-bold">Hands-on problem solver</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Hardware diagnostics, device repair, and practical troubleshooting.</p>
            </div>
            <div className="rounded-2xl border border-ink/[0.08] bg-paper p-5 dark:border-white/10 dark:bg-white/[0.035]">
              <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-purple/15 text-purple dark:text-[#d9c1ff]">
                <Server size={20} />
              </div>
              <h3 className="font-display text-sm font-bold">Home lab tinkerer</h3>
              <p className="mt-2 text-sm leading-6 text-muted">Self-hosted services, VPN tunnels, storage, and game servers.</p>
            </div>
          </div>
          <a
            href="#projects"
            className="mt-8 inline-flex items-center gap-2 text-sm font-semibold text-ink transition hover:text-crimson dark:text-white dark:hover:text-soft-pink"
          >
            See selected projects <ArrowUpRight size={16} />
          </a>
        </div>
      </div>
    </section>
  )
}

export default About
