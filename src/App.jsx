import { useEffect, useState } from 'react'
import About from './components/About'
import Contact from './components/Contact'
import Footer from './components/Footer'
import Hero from './components/Hero'
import MusicToggle from './components/MusicToggle'
import Navbar from './components/Navbar'
import Projects from './components/Projects'
import Skills from './components/Skills'
import columbinaBackground from './assets/columbina.jpg'

function App() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem('theme') === 'light' ? 'light' : 'dark'
  })

  useEffect(() => {
    localStorage.setItem('theme', theme)
    document.documentElement.classList.toggle('dark', theme === 'dark')
    document.documentElement.dataset.theme = theme
  }, [theme])

  const toggleTheme = () => setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))

  return (
    <div className="site-shell min-h-screen overflow-hidden bg-paper text-ink transition-colors duration-300 dark:bg-night dark:text-white">
      <div className="pointer-events-none fixed inset-0 z-0" aria-hidden="true">
        <div className="backdrop-wash absolute inset-0" />
        <div className="absolute inset-0 bg-contain bg-center bg-no-repeat opacity-[0.38]" style={{ backgroundImage: `url("${columbinaBackground}")` }} />
      </div>
      <div className="relative z-10">
        <Navbar theme={theme} onToggleTheme={toggleTheme} />
        <main>
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Contact />
        </main>
        <Footer />
        <MusicToggle />
      </div>
    </div>
  )
}

export default App
