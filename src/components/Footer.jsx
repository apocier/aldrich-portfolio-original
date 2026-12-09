import { ArrowUp } from 'lucide-react'

function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-5 py-7 text-center sm:flex-row sm:px-8 sm:text-left">
      <p className="text-xs text-muted">
        © {new Date().getFullYear()} Aldrich Jarl Ocier <span className="mx-1 text-crimson dark:text-soft-pink">·</span> Created for WebProg.
      </p>
      <a href="#home" className="inline-flex items-center gap-2 text-xs font-semibold text-muted transition hover:text-ink dark:hover:text-white">
        Back to top <ArrowUp size={14} />
      </a>
    </footer>
  )
}

export default Footer
