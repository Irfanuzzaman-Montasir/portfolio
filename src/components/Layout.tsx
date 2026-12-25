import { useEffect, useState, type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Download, Github, Linkedin, Mail, Menu, X } from 'lucide-react'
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

      {/* BroAbroad-style Dark Editorial Footer */}
      <footer className="relative overflow-hidden border-t border-line bg-[#060607] text-ink">
        <div className="mx-auto max-w-6xl px-5 pt-14 pb-8 sm:px-8">
          {/* Top 4-column Grid */}
          <div className="grid gap-10 md:grid-cols-12">
            {/* Brand Column */}
            <div className="md:col-span-5">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 text-base font-semibold tracking-[-0.02em] text-ink"
              >
                <span className="inline-flex h-7 w-7 items-center justify-center rounded-md bg-accent font-sans text-xs font-bold text-white">
                  IM
                </span>
                <span>{PROFILE.name}</span>
              </Link>

              <p className="mt-3 max-w-xs text-[13.5px] leading-relaxed text-muted">
                Data Analytics, AI/ML, Business Intelligence, and full-stack software systems.
              </p>

              <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-line bg-surface px-3.5 py-1.5 text-xs text-ink/90">
                <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
                <span>Open to AI/ML &amp; Data Roles</span>
              </div>
            </div>

            {/* Link Columns */}
            <div className="grid grid-cols-3 gap-6 md:col-span-7">
              <div>
                <p className="text-xs font-semibold text-ink">Explore</p>
                <ul className="mt-3.5 space-y-2.5 text-[13px] text-muted">
                  <li>
                    <Link to="/#dashboards" className="transition-colors hover:text-ink">
                      Dashboards
                    </Link>
                  </li>
                  <li>
                    <Link to="/#academic-projects" className="transition-colors hover:text-ink">
                      Academic
                    </Link>
                  </li>
                  <li>
                    <Link to="/#fun-projects" className="transition-colors hover:text-ink">
                      Fun Projects
                    </Link>
                  </li>
                  <li>
                    <Link to="/#expertise" className="transition-colors hover:text-ink">
                      Expertise
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold text-ink">Case Studies</p>
                <ul className="mt-3.5 space-y-2.5 text-[13px] text-muted">
                  <li>
                    <Link
                      to="/projects/data-analytics-bi"
                      className="transition-colors hover:text-ink"
                    >
                      BI Dashboards
                    </Link>
                  </li>
                  <li>
                    <Link to="/projects/cholosave" className="transition-colors hover:text-ink">
                      CholoSave
                    </Link>
                  </li>
                  <li>
                    <Link to="/projects/mrv-wrapper" className="transition-colors hover:text-ink">
                      MRV Wrapper
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <p className="text-xs font-semibold text-ink">Profile</p>
                <ul className="mt-3.5 space-y-2.5 text-[13px] text-muted">
                  <li>
                    <Link to="/#about" className="transition-colors hover:text-ink">
                      About &amp; Education
                    </Link>
                  </li>
                  <li>
                    <Link to="/#credentials" className="transition-colors hover:text-ink">
                      Credentials
                    </Link>
                  </li>
                  <li>
                    <a
                      href={PROFILE.cvPath}
                      download={PROFILE.cvFileName}
                      className="transition-colors hover:text-ink"
                    >
                      Download CV
                    </a>
                  </li>
                  <li>
                    <Link to="/#contact" className="transition-colors hover:text-ink">
                      Contact
                    </Link>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Middle Divider & Bottom Bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 sm:flex-row sm:items-center">
            <p className="text-xs text-subtle">
              © {new Date().getFullYear()} {PROFILE.name}. {PROFILE.location}.
            </p>

            <div className="flex items-center gap-4">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
                className="text-muted transition-colors hover:text-ink"
              >
                <Github className="h-4 w-4" />
              </a>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
                className="text-[#0A66C2] transition-opacity hover:opacity-80"
              >
                <Linkedin className="h-4 w-4" />
              </a>
              <a
                href={`mailto:${PROFILE.email}`}
                aria-label="Email"
                className="text-[#34D399] transition-opacity hover:opacity-80"
              >
                <Mail className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        {/* Giant Faded Wordmark */}
        <div
          className="pointer-events-none select-none overflow-hidden px-4 text-center leading-none"
          aria-hidden="true"
        >
          <p className="-mb-4 font-sans text-[17vw] font-bold tracking-[-0.04em] bg-gradient-to-b from-white/75 via-white/25 to-transparent bg-clip-text text-transparent sm:-mb-6 lg:text-[13rem]">
            MONTASIR
          </p>
        </div>
      </footer>
    </div>
  )
}
