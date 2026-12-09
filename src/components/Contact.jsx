import { ArrowUpRight, Code2, MessageCircle } from 'lucide-react'

function Contact() {
  return (
    <section id="contact" className="border-t border-ink/5 bg-white/55 dark:border-white/10 dark:bg-white/[0.025]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="relative overflow-hidden rounded-[2rem] bg-ink px-7 py-12 text-white sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full bg-lime/10 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-52 w-52 rounded-full bg-[#b9a8ff]/10 blur-3xl" />
          <div className="relative grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">03 / Say hello</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight tracking-[-0.06em] sm:text-6xl">
                Got an idea?
                <br />
                Let&apos;s figure it out.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-white/60 sm:text-base">
                I&apos;m always happy to connect with fellow makers, students, and curious people. Find me on GitHub.
              </p>
            </div>
            <a
              href="https://github.com/apocier"
              target="_blank"
              rel="noreferrer"
              className="inline-flex w-fit items-center gap-3 rounded-full bg-lime px-5 py-3.5 text-sm font-bold text-ink transition hover:-translate-y-0.5"
            >
              <Code2 size={17} /> Visit my GitHub <ArrowUpRight size={16} />
            </a>
          </div>
          <div className="relative mt-12 flex items-center gap-2 border-t border-white/10 pt-5 font-mono text-[10px] text-white/35">
            <MessageCircle size={13} />
            UPDATE THE GITHUB LINK IN src/components/CONTACT.JSX
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
