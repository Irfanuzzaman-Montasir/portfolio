import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { ArrowUpRight, Download, Github, Linkedin, Mail, Menu, X } from 'lucide-react'
import { PROFILE } from '../data/profile'

const NAV_LINKS = [
  { label: 'Dashboards', href: '/#dashboards' },
  { label: 'Academic', href: '/#academic-projects' },
  { label: 'Fun', href: '/#fun-projects' },
  { label: 'Expertise', href: '/#expertise' },
  { label: 'About', href: '/#about' },
  { label: 'Credentials', href: '/#credentials' },
  { label: 'Contact', href: '/#contact' },
]

export function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMenuOpen(false)
  }, [location.pathname, location.hash])

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1)
      const timer = window.setTimeout(() => {
        const el = document.getElementById(targetId)
        if (el) el.scrollIntoView({ behavior: 'smooth' })
      }, 60)
      return () => window.clearTimeout(timer)
    }
    window.scrollTo({ top: 0 })
  }, [location.pathname, location.hash])

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-ink">
      {/* Skip Link */}
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-sm focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
      >
        Skip to main content
      </a>

      {/* Sticky Editorial Header */}
      <header
        className={`sticky top-0 z-40 border-b transition-colors duration-200 ${
          scrolled
            ? 'border-line bg-canvas/95 backdrop-blur-sm'
            : 'border-transparent bg-canvas'
        }`}
      >
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
          <Link
            to="/"
            className="flex items-center gap-2.5 text-[15px] font-semibold tracking-[-0.02em] text-ink transition-colors hover:text-accent"
          >
            <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-accent font-sans text-xs font-bold text-white shadow-xs">
              IM
            </span>
            <span className="hidden sm:inline">{PROFILE.name}</span>
            <span className="sm:hidden">{PROFILE.shortName}</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-7 md:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                to={item.href}
                className="text-[13px] font-medium text-muted transition-colors hover:text-ink"
              >
                {item.label}
              </Link>
            ))}
            <a
              href={PROFILE.cvPath}
              download={PROFILE.cvFileName}
              className="inline-flex items-center gap-1.5 rounded-lg bg-accent px-3.5 py-1.5 text-[13px] font-medium text-white shadow-xs transition-colors hover:bg-accent-hover"
            >
              <Download className="h-3.5 w-3.5" />
              CV
            </a>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="inline-flex h-9 w-9 items-center justify-center rounded-sm border border-line text-ink md:hidden"
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <div className="border-t border-line bg-canvas px-5 py-5 md:hidden">
            <nav className="flex flex-col gap-3" aria-label="Mobile navigation">
              {NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  to={item.href}
                  className="py-1.5 text-sm font-medium text-ink transition-colors hover:text-accent"
                >
                  {item.label}
                </Link>
              ))}
              <a
                href={PROFILE.cvPath}
                download={PROFILE.cvFileName}
                className="mt-2 inline-flex w-fit items-center gap-2 rounded-sm border border-accent bg-accent px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
              >
                <Download className="h-4 w-4" />
                Download CV (PDF)
              </a>
            </nav>
          </div>
        )}
      </header>

      {/* Main Content */}
      <main id="main-content" className="flex-1">
        {children}
      </main>

      {/* Minimal Editorial Footer */}
      <footer className="border-t border-line bg-canvas">
        <div className="mx-auto flex max-w-6xl flex-col gap-6 px-5 py-10 sm:flex-row sm:items-center sm:justify-between sm:px-8">
          <div>
            <p className="font-serif text-base text-ink">{PROFILE.name}</p>
            <p className="mt-1 text-xs text-muted">
              {PROFILE.location} · Data Analytics, AI/ML, BI &amp; Data Warehousing
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-muted">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <Mail className="h-3.5 w-3.5" />
              Email
            </a>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <Github className="h-3.5 w-3.5" />
              GitHub
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-1.5 transition-colors hover:text-ink"
            >
              <Linkedin className="h-3.5 w-3.5" />
              LinkedIn
              <ArrowUpRight className="h-3 w-3" />
            </a>
            <span className="font-mono text-[11px] text-subtle tabular-nums">
              © {new Date().getFullYear()}
            </span>
          </div>
        </div>
      </footer>
    </div>
  )
}
