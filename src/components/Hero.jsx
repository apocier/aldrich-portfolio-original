import { ArrowDown, ArrowUpRight, Braces, Code2, Sparkles } from 'lucide-react'
import columbinaBackground from '../assets/columbina.jpg'

function Hero() {
  return (
    <section id="home" className="relative isolate mx-auto flex min-h-[760px] max-w-6xl items-center px-5 pb-20 pt-32 sm:px-8 lg:min-h-[820px]">
      <div
        className="hero-art absolute inset-0 z-0"
        style={{ backgroundImage: `url("${columbinaBackground}")` }}
        aria-hidden="true"
      />
      <div className="hero-wash absolute inset-0 z-[1]" aria-hidden="true" />
      <div className="hero-grid absolute inset-x-0 top-0 z-[2] h-[680px]" aria-hidden="true" />
      <div className="relative z-10 grid w-full items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-crimson/20 bg-white/70 px-3.5 py-2 text-xs font-medium text-muted shadow-sm dark:border-soft-pink/20 dark:bg-white/5">
            <span className="h-2 w-2 rounded-full bg-crimson shadow-[0_0_12px_rgba(230,57,86,0.7)] dark:bg-soft-pink" />
            BSIT STUDENT · ASIA PACIFIC COLLEGE
          </div>
          <p className="mb-3 font-mono text-sm text-muted">Hello, world! I&apos;m</p>
          <h1 className="font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.075em] sm:text-7xl lg:text-[88px]">
            Aldrich Jarl
            <br />
            <span className="text-crimson dark:text-soft-pink">Ocier</span>
            <span className="text-ink/20 dark:text-white/20">.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted sm:text-xl">
            Tech tinkerer. Tech enthusiast. I enjoy turning curious ideas into thoughtful digital experiences—from diagnosing
            hardware to building web applications.
          </p>
          <p className="mt-5 border-l-2 border-crimson pl-4 font-display text-sm font-semibold text-ink/75 dark:border-soft-pink dark:text-white/75">
            &ldquo;If it&apos;s broken, I could probably fix it.&rdquo;
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-crimson to-[#b91535] px-5 py-3 text-sm font-bold text-white shadow-[0_8px_24px_rgba(230,57,86,0.25)] transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(230,57,86,0.4)]"
            >
              Explore my work <ArrowDown size={16} />
            </a>
            <a
              href="https://github.com/apocier"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-5 py-3 text-sm font-semibold transition hover:border-crimson/50 hover:text-crimson dark:border-white/15 dark:hover:border-soft-pink/50 dark:hover:text-soft-pink"
            >
              GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[410px]">
          <div className="absolute -left-7 top-16 hidden h-16 w-16 rotate-12 items-center justify-center rounded-2xl border border-ink/10 bg-paper text-crimson shadow-xl dark:border-soft-pink/15 dark:bg-night dark:text-soft-pink sm:flex">
            <Braces size={28} />
          </div>
          <div className="absolute -right-4 bottom-20 hidden h-14 w-14 -rotate-12 items-center justify-center rounded-2xl bg-crimson text-white shadow-xl sm:flex">
            <Sparkles size={24} />
          </div>
          <div className="rounded-[2rem] border border-crimson/10 bg-white/75 p-4 shadow-[0_35px_100px_rgba(50,20,45,0.12)] backdrop-blur dark:border-soft-pink/15 dark:bg-[#101321]/80 dark:shadow-black/30 sm:p-5">
            <div className="overflow-hidden rounded-[1.4rem] bg-[#0b0d18]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#e63956]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#facc15]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#4ade80]" />
                </div>
                <span className="font-mono text-[10px] text-white/40">user_profile.json</span>
                <Code2 size={15} className="text-soft-pink/80" />
              </div>
              <div className="space-y-4 px-5 py-7 font-mono text-xs leading-6 sm:px-7 sm:py-9 sm:text-sm">
                <p className="text-white/35">{'// a little about me'}</p>
                <p>
                  <span className="text-purple">const</span> <span className="text-cyan">aldrich</span> = {'{'}
                </p>
                <p className="pl-5 text-white/80">
                  focus: <span className="text-soft-pink">&apos;systems + web&apos;</span>,
                </p>
                <p className="pl-5 text-white/80">
                  skills: <span className="text-soft-pink">&apos;hardware, Linux&apos;</span>,
                </p>
                <p className="pl-5 text-white/80">
                  education: <span className="text-soft-pink">&apos;BSIT @ APC&apos;</span>,
                </p>
                <p className="pl-5 text-white/80">
                  motto: <span className="text-cyan">&apos;keep tinkering&apos;</span>,
                </p>
                <p>{'}'}</p>
                <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-[11px] text-white/40">
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-crimson" />
                  from the circuit board to the cloud
                </div>
              </div>
            </div>
          </div>
          <p className="mt-5 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-muted">
            currently on my learning journey
          </p>
        </div>
      </div>
    </section>
  )
}

export default Hero
