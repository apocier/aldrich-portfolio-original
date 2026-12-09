import { ArrowUpRight, BriefcaseBusiness, Code2, Mail } from 'lucide-react'
import { contactLinks } from '../data/portfolio'

const contactIcons = { github: Code2, linkedin: BriefcaseBusiness, mail: Mail }

function Contact() {
  return (
    <section id="contact" className="border-t border-ink/5 bg-white/55 dark:border-white/10 dark:bg-white/[0.025]">
      <div className="mx-auto max-w-6xl px-5 py-24 sm:px-8 lg:py-32">
        <div className="relative overflow-hidden rounded-[2rem] border border-soft-pink/15 bg-[#111322] px-7 py-12 text-white shadow-[0_24px_70px_rgba(50,15,45,0.18)] sm:px-12 sm:py-16 lg:px-16">
          <div className="absolute -right-12 -top-20 h-72 w-72 rounded-full bg-crimson/15 blur-3xl" />
          <div className="absolute -bottom-24 left-1/3 h-52 w-52 rounded-full bg-purple/10 blur-3xl" />
          <div className="relative">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-white/45">04 / Contact</p>
              <h2 className="mt-5 max-w-2xl font-display text-4xl font-bold leading-tight tracking-[-0.06em] sm:text-6xl">
                Let&apos;s connect
                <br />
                or work together.
              </h2>
              <p className="mt-5 max-w-lg text-sm leading-7 text-white/60 sm:text-base">
                Open to technical collaboration, software projects, and conversations with fellow tech enthusiasts.
              </p>
            </div>
            <div className="mt-9 grid gap-3 sm:grid-cols-3">
              {contactLinks.map(({ label, detail, href, icon }) => {
                const Icon = contactIcons[icon]
                const isExternal = href.startsWith('http')

                return (
                  <a
                    key={label}
                    href={href}
                    target={isExternal ? '_blank' : undefined}
                    rel={isExternal ? 'noreferrer' : undefined}
                    className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.035] p-4 transition hover:-translate-y-0.5 hover:border-soft-pink/40 hover:bg-white/[0.07]"
                  >
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-soft-pink/10 text-soft-pink">
                      <Icon size={18} />
                    </span>
                    <span className="min-w-0">
                      <span className="block text-xs font-semibold text-white/90">{label}</span>
                      <span className="mt-1 block truncate text-[11px] text-white/50">{detail}</span>
                    </span>
                    <ArrowUpRight size={14} className="ml-auto shrink-0 text-white/35 transition group-hover:text-soft-pink" />
                  </a>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
