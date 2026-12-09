import { useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import PropTypes from 'prop-types'

const links = [
  { label: 'Profile', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Work', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="fixed inset-x-0 top-0 z-50 border-b border-ink/5 bg-paper/85 backdrop-blur-xl dark:border-white/10 dark:bg-night/85">
      <nav className="mx-auto flex h-[76px] max-w-6xl items-center justify-between px-5 sm:px-8" aria-label="Main navigation">
        <a
          href="#home"
          className="font-display text-sm font-extrabold tracking-[-0.06em] text-ink dark:text-white"
          onClick={() => setMenuOpen(false)}
        >
          ALDRICH<span className="text-crimson dark:text-soft-pink">.</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ label, href }) => (
            <a key={href} href={href} className="text-sm text-muted transition hover:text-ink dark:hover:text-white">
              {label}
            </a>
          ))}
          <button
            type="button"
            className="rounded-full border border-ink/10 p-2.5 text-ink transition hover:bg-ink/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            className="rounded-full border border-ink/10 p-2.5 text-ink dark:border-white/15 dark:text-white"
            onClick={onToggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
          </button>
          <button
            type="button"
            className="rounded-full border border-ink/10 p-2.5 text-ink dark:border-white/15 dark:text-white"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={17} /> : <Menu size={17} />}
          </button>
        </div>
      </nav>

      {menuOpen && (
        <div className="border-t border-ink/5 bg-paper px-5 py-4 dark:border-white/10 dark:bg-night md:hidden">
          <div className="mx-auto flex max-w-6xl flex-col gap-1">
            {links.map(({ label, href }) => (
              <a
                key={href}
                href={href}
                className="rounded-xl px-3 py-3 text-sm text-muted transition hover:bg-ink/5 hover:text-ink dark:hover:bg-white/5 dark:hover:text-white"
                onClick={() => setMenuOpen(false)}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  )
}

Navbar.propTypes = {
  theme: PropTypes.oneOf(['dark', 'light']).isRequired,
  onToggleTheme: PropTypes.func.isRequired,
}

export default Navbar
