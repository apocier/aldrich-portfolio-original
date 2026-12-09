import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import PropTypes from 'prop-types'
import { navigationLinks } from '../data/portfolio'

function ThemeButton({ theme, onToggleTheme }) {
  return (
    <button
      id="theme-toggle"
      type="button"
      className="theme-button"
      onClick={onToggleTheme}
      aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
    >
      {theme === 'dark' ? '🌙' : '☀️'}
    </button>
  )
}

ThemeButton.propTypes = {
  theme: PropTypes.oneOf(['dark', 'light']).isRequired,
  onToggleTheme: PropTypes.func.isRequired,
}

function Navbar({ theme, onToggleTheme }) {
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <header>
      <div className="wrap">
        <a className="brand" href="#home" onClick={closeMenu}>
          ALDRICH<span>.</span>
        </a>
        <nav className="desktop-nav" aria-label="Main navigation">
          {navigationLinks.map(({ label, href }) => (
            <a key={href} href={href}>
              {label}
            </a>
          ))}
          <ThemeButton theme={theme} onToggleTheme={onToggleTheme} />
        </nav>
        <button
          type="button"
          className="mobile-menu-button md:hidden"
          onClick={() => setMenuOpen((open) => !open)}
          aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={menuOpen}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      {menuOpen && (
        <nav className="mobile-menu md:hidden" aria-label="Mobile navigation">
          {navigationLinks.map(({ label, href }) => (
            <a key={href} href={href} onClick={closeMenu}>
              {label}
            </a>
          ))}
          <ThemeButton theme={theme} onToggleTheme={onToggleTheme} />
        </nav>
      )}
    </header>
  )
}

Navbar.propTypes = {
  theme: PropTypes.oneOf(['dark', 'light']).isRequired,
  onToggleTheme: PropTypes.func.isRequired,
}

export default Navbar
