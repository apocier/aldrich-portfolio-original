import { ArrowDown, ArrowUpRight, Braces, Code2, Sparkles } from 'lucide-react'

function Hero() {
  return (
    <section id="home" className="relative mx-auto flex min-h-[760px] max-w-6xl items-center px-5 pb-20 pt-32 sm:px-8 lg:min-h-[820px]">
      <div className="hero-grid absolute inset-x-0 top-0 -z-10 h-[680px]" />
      <div className="grid w-full items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="max-w-2xl">
          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-ink/10 bg-white/70 px-3.5 py-2 text-xs font-medium text-muted shadow-sm dark:border-white/10 dark:bg-white/5">
            <span className="h-2 w-2 rounded-full bg-lime shadow-[0_0_12px_rgba(215,250,110,0.8)]" />
            BSIT STUDENT · ALWAYS CURIOUS
          </div>
          <p className="mb-3 font-mono text-sm text-muted">Hello, world! I&apos;m</p>
          <h1 className="font-display text-5xl font-extrabold leading-[0.98] tracking-[-0.075em] sm:text-7xl lg:text-[88px]">
            Aldrich Jarl
            <br />
            <span className="text-lime">Ocier</span>
            <span className="text-ink/20 dark:text-white/20">.</span>
          </h1>
          <p className="mt-7 max-w-xl text-lg leading-8 text-muted sm:text-xl">
            I&apos;m a developer-in-the-making who loves tinkering, learning how things work, and turning ideas into something real.
          </p>
          <p className="mt-5 border-l-2 border-lime pl-4 font-display text-sm font-semibold text-ink/75 dark:text-white/75">
            &ldquo;If it&apos;s broken, I could probably fix it.&rdquo;
          </p>
          <div className="mt-9 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-full bg-lime px-5 py-3 text-sm font-bold text-ink transition hover:-translate-y-0.5 hover:shadow-[0_8px_24px_rgba(215,250,110,0.2)]"
            >
              Explore my work <ArrowDown size={16} />
            </a>
            <a
              href="https://github.com/apocier"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-ink/10 px-5 py-3 text-sm font-semibold transition hover:border-ink/30 dark:border-white/15 dark:hover:border-white/40"
            >
              GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[410px]">
          <div className="absolute -left-7 top-16 hidden h-16 w-16 rotate-12 items-center justify-center rounded-2xl border border-ink/10 bg-paper text-lime shadow-xl dark:border-white/10 dark:bg-night sm:flex">
            <Braces size={28} />
          </div>
          <div className="absolute -right-4 bottom-20 hidden h-14 w-14 -rotate-12 items-center justify-center rounded-2xl bg-lime text-ink shadow-xl sm:flex">
            <Sparkles size={24} />
          </div>
          <div className="rounded-[2rem] border border-ink/10 bg-white/75 p-4 shadow-[0_35px_100px_rgba(30,35,20,0.12)] backdrop-blur dark:border-white/10 dark:bg-white/[0.04] dark:shadow-black/30 sm:p-5">
            <div className="overflow-hidden rounded-[1.4rem] bg-[#171a17]">
              <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
                <div className="flex gap-1.5" aria-hidden="true">
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ff8174]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#ffd36f]" />
                  <span className="h-2.5 w-2.5 rounded-full bg-[#a7e17a]" />
                </div>
                <span className="font-mono text-[10px] text-white/40">aldrich.js</span>
                <Code2 size={15} className="text-lime/80" />
              </div>
              <div className="space-y-4 px-5 py-7 font-mono text-xs leading-6 sm:px-7 sm:py-9 sm:text-sm">
                <p className="text-white/35">{'// a little about me'}</p>
                <p>
                  <span className="text-[#c5a7ff]">const</span> <span className="text-[#a9e3ff]">developer</span> = {'{'}
                </p>
                <p className="pl-5 text-white/80">
                  name: <span className="text-lime">&apos;Aldrich&apos;</span>,
                </p>
                <p className="pl-5 text-white/80">
                  status: <span className="text-lime">&apos;learning&apos;</span>,
                </p>
                <p className="pl-5 text-white/80">
                  mindset: <span className="text-lime">&apos;keep tinkering&apos;</span>,
                </p>
                <p className="pl-5 text-white/80">
                  coffee: <span className="text-[#ffbd91]">true</span>,
                </p>
                <p>{'}'}</p>
                <div className="mt-7 flex items-center gap-2 border-t border-white/10 pt-5 text-[11px] text-white/40">
                  <span className="inline-block h-2 w-2 animate-pulse rounded-full bg-lime" />
                  building, breaking, learning, repeating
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
