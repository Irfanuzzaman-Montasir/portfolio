import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Shield, Trophy, Users } from 'lucide-react'
import { CHOLOSAVE_EVOLUTION, CHOLOSAVE_TEAM } from '../data/projects'
import { CholoSaveArchitectureDiagram } from '../components/Diagrams'
import { SeoHead } from '../components/SeoHead'

export function CholoSaveCaseStudy() {
  const primaryRepo = CHOLOSAVE_EVOLUTION.find((e) => e.primary)!

  return (
    <>
      <SeoHead
        title="CholoSave Case Study | Irfanuzzaman Montasir"
        description="UIU CSE Project Show Champion 2025: CholoSave collaborative savings and investment platform built with Laravel 12, MySQL, Tailwind CSS, OTP payments, DomPDF, and Flask/Groq AI microservice."
      />

      <article className="mx-auto max-w-5xl px-5 pt-10 pb-20 sm:px-8 md:pt-14 md:pb-28">
        <Link
          to="/#academic-projects"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        {/* Header */}
        <header className="mt-8 border-b border-line pb-10">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              Case Study 02 · FinTech Systems
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-accent/30 bg-accent-soft px-2.5 py-0.5 font-mono text-[10.5px] font-medium text-accent">
              <Trophy className="h-3 w-3" />
              Champion: UIU CSE Project Show 2025
            </span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.1] tracking-[-0.02em] text-ink md:text-[3.1rem]">
            CholoSave: Collaborative Savings &amp; Investment Platform
          </h1>

          <p className="mt-4 max-w-3xl text-[16.5px] leading-relaxed text-muted">
            A full-stack group savings platform enabling friends and communities to set financial goals, verify installment payments via OTP, vote democratically on loans and investments, generate PDF statements, and receive Bangladesh-contextualized AI investment guidance.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href={primaryRepo.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2 text-[13px] font-medium text-canvas transition-colors hover:bg-accent"
            >
              View Primary Repo (cholosave-swe)
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-8 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">My Role</p>
              <p className="mt-1 text-sm font-medium text-ink">Team Lead &amp; Backend</p>
            </div>
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Team Size</p>
              <p className="mt-1 text-sm font-medium text-ink">4 Engineers</p>
            </div>
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Recognition</p>
              <p className="mt-1 text-sm font-medium text-accent">Champion (CSE 3412)</p>
            </div>
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Core Stack</p>
              <p className="mt-1 text-sm font-medium text-ink">Laravel 12 · MySQL · Flask</p>
            </div>
          </div>
        </header>

        {/* Problem & Objectives */}
        <section className="grid gap-8 border-b border-line py-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl text-ink">Business &amp; Technical Problem</h2>
            <p className="mt-3 text-[14.5px] leading-relaxed text-muted">
              Community and peer savings groups frequently manage recurring contributions, emergency loans, and investment decisions through spreadsheets and informal chat threads. That makes tracking who paid, auditing withdrawals, recording group consent, and generating reliable summaries error-prone and opaque.
            </p>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-ink">Objectives</h2>
            <ul className="mt-3 space-y-2 text-[14.5px] leading-relaxed text-muted">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Provide structured group savings ledgers with goal tracking, emergency funds, and transparent profit/return history.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Add verification layers (OTP payment confirmation, role-based admin middleware, downloadable PDF reports).</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Support democratic group voting, leaderboard visibility, real-time communication, and AI-assisted Bangladesh financial tips.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Championship & Team Leadership */}
        <section className="border-b border-line py-10">
          <div className="rounded-sm border border-accent/30 bg-accent-soft/55 p-6 md:p-7">
            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              <Trophy className="h-4 w-4" />
              UIU CSE Project Show 2025 Championship &amp; Team Leadership
            </div>
            <h2 className="mt-2 font-serif text-2xl text-ink md:text-[1.85rem]">
              Leading a 4-member team from concept to 1st Place
            </h2>
            <p className="mt-2.5 max-w-3xl text-[14.5px] leading-relaxed text-muted">
              CholoSave won <strong className="font-medium text-ink">Champion</strong> at the <strong className="font-medium text-ink">UIU CSE Project Show 2025</strong> in System Analysis and Design Laboratory (CSE 3412). As Team Lead, I designed the relational MySQL schema, built core Laravel backend services and OTP payment flows, implemented PDF reporting, and coordinated integration across frontend, group features, and AI investment APIs.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {CHOLOSAVE_TEAM.map((member) => (
                <div
                  key={member.name}
                  className={`rounded-sm border p-3.5 ${
                    member.isMe
                      ? 'border-accent bg-surface'
                      : 'border-line bg-surface/80'
                  }`}
                >
                  <div className="flex items-center gap-2">
                    <Users className="h-3.5 w-3.5 text-accent" />
                    <p className="text-[13.5px] font-semibold text-ink">{member.name}</p>
                  </div>
                  <p className="mt-1 text-xs text-muted">{member.role}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Architecture Diagram */}
        <section className="border-b border-line py-10">
          <div className="mb-5">
            <h2 className="font-serif text-2xl text-ink md:text-[1.9rem]">Architecture &amp; Methodology</h2>
            <p className="mt-2 max-w-3xl text-[14.5px] leading-relaxed text-muted">
              Built as a modular Laravel 12 MVC web application backed by MySQL, with role-gated group admin middleware, SMTP OTP verification, DomPDF financial statements, real-time messaging via Pusher/WebSocket, and an isolated Python Flask AI microservice.
            </p>
          </div>

          <CholoSaveArchitectureDiagram />

          <p className="mt-3 text-xs italic text-subtle">
            Note: The repository does not contain UI screenshots (the README lists screenshots as &ldquo;Coming soon!&rdquo;). This diagram reflects the actual verified modules in <code className="font-mono">cholosave-swe</code> rather than fabricated mockups.
          </p>

          <div className="mt-7 grid gap-4 md:grid-cols-3">
            <div className="rounded-sm border border-line bg-surface p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent">
                Payment &amp; Reporting
              </p>
              <h3 className="mt-2 font-serif text-lg text-ink">OTP Flows &amp; DomPDF</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                Installment initiation and email OTP verification (<code className="font-mono text-[11.5px]">PaymentOtp</code> mailable) protect group contributions. <code className="font-mono text-[11.5px]">ReportController</code> compiles group savings, approved loans, and withdrawals into downloadable PDF statements via DomPDF.
              </p>
            </div>
            <div className="rounded-sm border border-line bg-surface p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent">
                AI Microservice
              </p>
              <h3 className="mt-2 font-serif text-lg text-ink">Flask + Groq Advisory</h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                <code className="font-mono text-[11.5px]">ai_backend/generate_tips.py</code> uses <code className="font-mono text-[11.5px]">llama-3.3-70b-versatile</code> via Groq with restricted CORS (<code className="font-mono text-[11.5px]">localhost:8000</code>), 10 req/min rate limiting, and 5-minute SHA-256 response caching tailored to Bangladesh market context.
              </p>
            </div>
            <div className="rounded-sm border border-line bg-surface p-5">
              <p className="font-mono text-[10.5px] uppercase tracking-[0.1em] text-accent">
                Security Controls
              </p>
              <h3 className="mt-2 font-serif text-lg text-ink flex items-center gap-1.5">
                <Shield className="h-4 w-4 text-accent" />
                Breach Quadrilateral
              </h3>
              <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                The <code className="font-mono text-[11.5px]">CholoSave-CS</code> repository documents controls across infiltration, propagation, aggregation, and exfiltration, covering password hashing, RBAC, group isolation, input sanitization, and audit logging.
              </p>
            </div>
          </div>
        </section>

        {/* Repository Evolution */}
        <details className="border-b border-line py-8">
          <summary className="flex items-center justify-between gap-4 font-serif text-xl text-ink">
            Repository history <span className="font-sans text-sm text-accent">Show details +</span>
          </summary>
          <div className="disclosure-content">
          <p className="mt-2 text-[14.5px] text-muted">
            Tracking how the platform matured from raw PHP APIs into a full Laravel 12 system across four public repositories.
          </p>

          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {CHOLOSAVE_EVOLUTION.map((item) => (
              <a
                key={item.repo}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className={`group rounded-sm border p-5 transition-colors hover:border-accent ${
                  item.primary
                    ? 'border-accent/50 bg-accent-soft/40'
                    : 'border-line bg-surface'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-sm font-semibold text-ink group-hover:text-accent">
                    {item.repo}
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-[11px] text-subtle">
                    {item.period}
                    <ArrowUpRight className="h-3 w-3" />
                  </span>
                </div>
                {item.primary && (
                  <span className="mt-1.5 inline-block rounded-[2px] bg-accent px-1.5 py-0.5 font-mono text-[10px] text-white">
                    PRIMARY REPO
                  </span>
                )}
                <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.summary}</p>
              </a>
            ))}
          </div>
          </div>
        </details>

        {/* Tech & Lessons */}
        <section className="grid gap-8 py-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <h2 className="font-serif text-2xl text-ink">Technologies Used</h2>
            <div className="mt-4 flex flex-wrap gap-1.5">
              {[
                'Laravel 12',
                'PHP 8.2',
                'MySQL',
                'Laravel Sanctum',
                'Blade',
                'Tailwind CSS v4',
                'Vite',
                'JavaScript',
                'DomPDF',
                'Pusher / Echo',
                'Python Flask',
                'Groq API',
                'SSLCommerz (v1)',
                'Git & GitHub',
              ].map((tech) => (
                <span
                  key={tech}
                  className="rounded-sm border border-line bg-surface px-2.5 py-1 font-mono text-[11.5px] text-ink"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          <div className="md:col-span-7">
            <h2 className="font-serif text-2xl text-ink">Results &amp; Lessons Learned</h2>
            <ul className="mt-4 space-y-2.5 text-[14px] leading-relaxed text-muted">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Won 1st Place (Champion) at the UIU CSE Project Show 2025 for CSE 3412.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Migrating from vanilla PHP to Laravel 12 dramatically improved route organization, middleware enforcement, and Eloquent schema maintainability.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Isolating the LLM advisory endpoint inside a rate-limited, cached Flask service kept payment and ledger workflows decoupled from external API latency.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Leading a 4-member team reinforced clear interface contracts, milestone coordination, and balancing feature ambition against reliable demo delivery.</span>
              </li>
            </ul>
          </div>
        </section>

        {/* Navigation */}
        <nav className="mt-6 flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <Link
            to="/projects/data-analytics-bi"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            Previous: Data Analytics &amp; BI Dashboards
          </Link>
          <Link
            to="/projects/mrv-wrapper"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-ink"
          >
            Next Case Study: Green MRV Wrapper
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </article>
    </>
  )
}
