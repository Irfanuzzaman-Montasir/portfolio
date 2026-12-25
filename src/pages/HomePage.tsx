import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Brain,
  Check,
  Copy,
  Download,
  ExternalLink,
  FileText,
  Github,
  GraduationCap,
  Linkedin,
  Mail,
  Phone,
  ShieldCheck,
  Trophy,
} from 'lucide-react'
import { ACHIEVEMENTS, CERTIFICATIONS, PROFILE, SKILL_GROUPS } from '../data/profile'
import {
  BANGLA_DIALECT_PROJECT,
  BI_DASHBOARDS,
  CHOLOSAVE_EVOLUTION,
  MRV_REPO_URL,
  type GalleryImage,
} from '../data/projects'
import { DashboardCard } from '../components/DashboardPreview'
import { Lightbox } from '../components/Lightbox'
import { Reveal } from '../components/Reveal'
import { SectionHeader } from '../components/SectionHeader'
import { SeoHead } from '../components/SeoHead'

export function HomePage() {
  const [lightboxState, setLightboxState] = useState<{
    images: GalleryImage[]
    index: number | null
  }>({ images: [], index: null })
  const [copiedEmail, setCopiedEmail] = useState(false)

  const openLightbox = (images: GalleryImage[], index: number) => {
    setLightboxState({ images, index })
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopiedEmail(true)
      window.setTimeout(() => setCopiedEmail(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const [carrybee, ...excelDashboards] = BI_DASHBOARDS
  const primaryCert = CERTIFICATIONS.find((c) => c.tier === 'primary')
  const secondaryCerts = CERTIFICATIONS.filter((c) => c.tier === 'secondary')

  return (
    <>
      <SeoHead
        title="Irfanuzzaman Montasir | Data Analytics, AI/ML & Business Intelligence"
        description="Portfolio of Irfanuzzaman Montasir: B.Sc. CSE (Data Science) graduate focused on Data Analytics, AI/ML, Business Intelligence, and Data Warehousing."
      />

      {/* 1. HERO SECTION */}
      <section className="bg-dot-grid border-b border-line">
        <div className="mx-auto max-w-6xl px-5 pt-14 pb-16 sm:px-8 md:pt-20 md:pb-24">
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14">
            {/* Left: Modern Product-Style Intro */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full border border-accent/25 bg-accent-soft px-3.5 py-1 font-mono text-[11px] font-medium text-accent">
                <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
                {PROFILE.tagline}
              </div>

              <h1 className="mt-5 font-sans text-4xl font-bold leading-[1.08] tracking-[-0.03em] text-ink sm:text-5xl lg:text-[3.35rem]">
                {PROFILE.heroHeadline}
              </h1>

              <p className="mt-5 max-w-xl text-[16px] leading-[1.7] text-muted">
                Computer Science and Engineering graduate (Major in Data Science) with a strong foundation in{' '}
                <span className="font-semibold text-ink underline decoration-[#38BDF8] decoration-2 underline-offset-4">
                  Data Analytics
                </span>{' '}
                and AI/ML. I build{' '}
                <span className="font-semibold text-ink underline decoration-[#FBBF24] decoration-2 underline-offset-4">
                  Power BI
                </span>{' '}
                and{' '}
                <span className="font-semibold text-ink underline decoration-[#34D399] decoration-2 underline-offset-4">
                  Excel dashboards
                </span>
                , benchmark{' '}
                <span className="font-semibold text-ink underline decoration-[#A855F7] decoration-2 underline-offset-4">
                  machine learning models
                </span>
                , and engineer full-stack software grounded in clean data.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href="#dashboards"
                  className="inline-flex items-center gap-2 rounded-lg bg-accent px-5 py-2.5 text-sm font-medium text-white shadow-xs transition-colors hover:bg-accent-hover"
                >
                  Explore Dashboards
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#academic-projects"
                  className="inline-flex items-center gap-2 rounded-lg border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink shadow-xs transition-colors hover:border-ink"
                >
                  Academic Projects
                </a>
                <a
                  href={PROFILE.cvPath}
                  download={PROFILE.cvFileName}
                  className="inline-flex items-center gap-2 rounded-lg border border-line bg-sand/70 px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:bg-sand"
                >
                  <Download className="h-4 w-4" />
                  Download CV
                </a>
              </div>

              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-line pt-5 text-[13px] text-muted">
                <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
                  <span className="inline-flex items-center gap-1.5">
                    <Trophy className="h-3.5 w-3.5 text-accent" />
                    UIU CSE Project Show Champion 2025
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <GraduationCap className="h-3.5 w-3.5 text-accent" />
                    B.Sc. CSE (Data Science) · CGPA 3.68
                  </span>
                </div>

                <div className="flex items-center gap-4">
                  <a
                    href={PROFILE.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
                  >
                    <Github className="h-3.5 w-3.5" />
                    GitHub
                  </a>
                  <a
                    href={PROFILE.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-ink transition-colors hover:text-accent"
                  >
                    <Linkedin className="h-3.5 w-3.5" />
                    LinkedIn
                  </a>
                </div>
              </div>
            </div>

            {/* Right: Circular Portrait */}
            <div className="mx-auto w-full max-w-[260px] sm:max-w-[290px] lg:col-span-5 lg:ml-auto lg:mr-0">
              <figure className="flex flex-col items-center">
                <div className="group relative flex h-64 w-64 items-center justify-center sm:h-72 sm:w-72">
                  {/* Rotating orbital ring + SQL, Python, Power BI logos */}
                  <div className="animate-spin-slow pointer-events-none absolute inset-0">
                    <svg
                      className="h-full w-full text-accent/45"
                      viewBox="0 0 100 100"
                      fill="none"
                      aria-hidden="true"
                    >
                      <circle
                        cx="50"
                        cy="50"
                        r="48.5"
                        stroke="currentColor"
                        strokeWidth="0.8"
                        strokeDasharray="4 4"
                      />
                    </svg>

                    {/* SQL Badge (Top: 0 deg) */}
                    <div
                      className="animate-spin-slow-reverse absolute left-1/2 top-0 flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface shadow-md"
                      title="SQL"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4 text-[#38BDF8]" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                        <ellipse cx="12" cy="5.5" rx="7" ry="2.5" />
                        <path d="M5 5.5v6c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5v-6" />
                        <path d="M5 11.5v6c0 1.38 3.13 2.5 7 2.5s7-1.12 7-2.5v-6" />
                      </svg>
                    </div>

                    {/* Python Badge (Bottom-Right: 120 deg) */}
                    <div
                      className="animate-spin-slow-reverse absolute left-[92%] top-[74%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface shadow-md"
                      title="Python"
                    >
                      <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" aria-hidden="true">
                        <path fill="#3776AB" d="M11.9 2C8.9 2 9.1 3.3 9.1 3.3v2.4h3v.7H7.2S5 6.1 5 9.2c0 3.1 1.9 3 1.9 3h1.1v-1.5s-.1-1.9 1.9-1.9h3.2s1.8 0 1.8-1.7V3.9S15.2 2 11.9 2zm-1.7 1.1c.3 0 .6.3.6.6s-.3.6-.6.6-.6-.3-.6-.6.3-.6.6-.6z"/>
                        <path fill="#FFD43B" d="M12.1 22c3 0 2.8-1.3 2.8-1.3v-2.4h-3v-.7h4.9S19 17.9 19 14.8c0-3.1-1.9-3-1.9-3h-1.1v1.5s.1 1.9-1.9 1.9h-3.2s-1.8 0-1.8 1.7v3.2S8.8 22 12.1 22zm1.7-1.1c-.3 0-.6-.3-.6-.6s.3-.6.6-.6.6.3.6.6-.3.6-.6.6z"/>
                      </svg>
                    </div>

                    {/* Power BI Badge (Bottom-Left: 240 deg) */}
                    <div
                      className="animate-spin-slow-reverse absolute left-[8%] top-[74%] flex h-9 w-9 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-line-strong bg-surface shadow-md"
                      title="Power BI"
                    >
                      <svg viewBox="0 0 24 24" className="h-4 w-4" aria-hidden="true">
                        <rect x="4" y="13" width="4" height="7" rx="1" fill="#D97706" />
                        <rect x="10" y="9" width="4" height="11" rx="1" fill="#F59E0B" />
                        <rect x="16" y="4" width="4" height="16" rx="1" fill="#FBBF24" />
                      </svg>
                    </div>
                  </div>

                  <div className="relative h-[86%] w-[86%] overflow-hidden rounded-full border-2 border-white/20 bg-sand shadow-md ring-1 ring-line transition-transform duration-500 group-hover:scale-[1.02]">
                    <img
                      src={PROFILE.portraitPath}
                      alt="Portrait of Irfanuzzaman Montasir"
                      className="block h-full w-full object-cover object-top"
                      width={746}
                      height={1200}
                    />
                  </div>
                </div>

                <figcaption className="mt-4 flex w-full max-w-[230px] items-center justify-between rounded-full border border-line bg-surface px-4 py-1.5 shadow-xs">
                  <span className="text-xs font-semibold text-ink">{PROFILE.name}</span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.08em] text-subtle">
                    Dhaka, BD
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </div>
      </section>

      {/* 2. PROJECT SECTION 01: DASHBOARDS (Power BI & Excel) */}
      <section id="dashboards" className="mx-auto max-w-6xl px-5 pt-16 pb-20 sm:px-8 md:pt-20 md:pb-24 scroll-mt-20">
        <Reveal>
          <SectionHeader
            index="01"
            label="Analytics & Business Intelligence"
            title="Dashboards (Power BI & Excel)"
            description="Every dashboard project published across my Power BI and Excel GitHub repositories, featuring actual screenshots, audited data notes, and actionable business recommendations."
            action={
              <div className="flex flex-wrap gap-2">
                <a
                  href="https://github.com/Irfanuzzaman-Montasir/powerbi-dashboards"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  powerbi-dashboards
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="https://github.com/Irfanuzzaman-Montasir/excel-dashboards"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  excel-dashboards
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            }
          />
        </Reveal>

        {/* Full-width Featured Power BI Dashboard */}
        <Reveal className="mb-8">
          <DashboardCard
            dashboard={carrybee}
            variant="featured"
            onOpenLightbox={openLightbox}
          />
        </Reveal>

        {/* Both Excel Dashboards Side by Side */}
        <div className="grid gap-8 lg:grid-cols-2">
          {excelDashboards.map((dash, idx) => (
            <Reveal key={dash.id} delay={idx * 70}>
              <DashboardCard
                dashboard={dash}
                variant="grid"
                onOpenLightbox={openLightbox}
              />
            </Reveal>
          ))}
        </div>

        <div className="mt-6 flex justify-end">
          <Link
            to="/projects/data-analytics-bi"
            className="inline-flex items-center gap-2 text-[13px] font-medium text-accent transition-colors hover:text-ink"
          >
            Open Complete BI Case Study (Hub Table, DAX &amp; Data Audit Notes)
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </section>

      {/* 3. PROJECT SECTION 02: ACADEMIC PROJECTS */}
      <section
        id="academic-projects"
        className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-28 scroll-mt-20"
      >
        <Reveal>
          <SectionHeader
            index="02"
            label="Engineering & Research"
            title="Academic Projects"
            description="Selected software engineering, sustainability technology, and AI/ML benchmarking projects completed during my B.Sc. in Computer Science and Engineering."
          />
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* 1. CholoSave */}
          <Reveal delay={0}>
            <article className="neon-card flex h-full flex-col rounded-lg">
              <div className="border-b border-line bg-canvas/70 px-5 py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent tabular-nums">
                    01 · FinTech Systems
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-sm border border-accent/30 bg-accent-soft px-2 py-0.5 font-mono text-[10px] font-medium text-accent">
                    <Trophy className="h-3 w-3" />
                    Champion
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-[1.55rem] leading-tight text-ink">
                  CholoSave
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                  Collaborative savings and investment platform built with Laravel 12, MySQL, OTP-verified payments, DomPDF reporting, and Flask/Groq AI guidance.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-px border-b border-line bg-line">
                <div className="bg-surface px-4 py-3">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-subtle">Role</p>
                  <p className="mt-0.5 text-[13px] font-semibold text-ink">Team Lead (4)</p>
                </div>
                <div className="bg-surface px-4 py-3">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-subtle">Award</p>
                  <p className="mt-0.5 text-[13px] font-semibold text-ink">UIU CSE Show</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 py-4">
                <p className="text-[13px] leading-relaxed text-muted">
                  Led team architecture across MySQL schemas, backend workflows, voting, leaderboards, and an isolated AI investment microservice.
                </p>

                <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
                  {['Laravel 12', 'MySQL', 'Flask', 'Tailwind'].map((t) => (
                    <span
                      key={t}
                      className="rounded-sm bg-sand px-2 py-0.5 font-mono text-[10.5px] text-ink/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-4">
                  <Link
                    to="/projects/cholosave"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent transition-colors hover:text-ink"
                  >
                    Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={CHOLOSAVE_EVOLUTION.find((e) => e.primary)?.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-muted transition-colors hover:text-ink"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 2. MRV Wrapper */}
          <Reveal delay={60}>
            <article className="neon-card flex h-full flex-col rounded-lg">
              <div className="border-b border-line bg-canvas/70 px-5 py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent tabular-nums">
                    02 · Sustainability Tech
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-sm border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-muted">
                    <ShieldCheck className="h-3 w-3 text-accent" />
                    v0.1
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-[1.55rem] leading-tight text-ink">
                  Green MRV Wrapper
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                  Python context manager tracking ML training energy and CO₂ emissions via CodeCarbon, hashing canonical MRV JSON, and anchoring integrity on local Ganache.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-px border-b border-line bg-line">
                <div className="bg-surface px-4 py-3">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-subtle">Integrity</p>
                  <p className="mt-0.5 text-[13px] font-semibold text-ink">SHA-256</p>
                </div>
                <div className="bg-surface px-4 py-3">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-subtle">Verifier</p>
                  <p className="mt-0.5 text-[13px] font-semibold text-ink">Streamlit UI</p>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 py-4">
                <p className="text-[13px] leading-relaxed text-muted">
                  Auto-detects PyTorch/TensorFlow/JAX and hardware specs, writes Solidity registry records via Web3.py, and detects tampered reports.
                </p>

                <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
                  {['Python', 'CodeCarbon', 'Solidity', 'Web3.py'].map((t) => (
                    <span
                      key={t}
                      className="rounded-sm bg-sand px-2 py-0.5 font-mono text-[10.5px] text-ink/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-4">
                  <Link
                    to="/projects/mrv-wrapper"
                    className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent transition-colors hover:text-ink"
                  >
                    Case Study
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <a
                    href={MRV_REPO_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-muted transition-colors hover:text-ink"
                  >
                    GitHub
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>

          {/* 3. Bangla Dialect Normalization */}
          <Reveal delay={120}>
            <article className="neon-card flex h-full flex-col rounded-lg">
              <div className="border-b border-line bg-canvas/70 px-5 py-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent tabular-nums">
                    03 · AI/ML &amp; NLP
                  </span>
                  <span className="inline-flex items-center gap-1 rounded-sm border border-line-strong bg-surface px-2 py-0.5 font-mono text-[10px] font-medium text-muted">
                    <Brain className="h-3 w-3 text-accent" />
                    Benchmark
                  </span>
                </div>
                <h3 className="mt-3 font-serif text-[1.55rem] leading-tight text-ink">
                  {BANGLA_DIALECT_PROJECT.title}
                </h3>
                <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">
                  Comparative SacreBLEU benchmark of 4 transformer models (Small100, NLLB-200, BanglaT5, mBART-50) on {BANGLA_DIALECT_PROJECT.datasetSize} across 5 regional Bangla dialects.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-px border-b border-line bg-line">
                <div className="bg-surface px-4 py-3">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-subtle">Best Model</p>
                  <p className="mt-0.5 text-[13px] font-semibold text-accent">BanglaT5</p>
                </div>
                <div className="bg-surface px-4 py-3">
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-subtle">Avg BLEU</p>
                  <p className="mt-0.5 font-mono text-[13px] font-semibold text-ink tabular-nums">
                    {BANGLA_DIALECT_PROJECT.averages.banglat5}
                  </p>
                </div>
              </div>

              <div className="flex flex-1 flex-col px-5 py-4">
                <div className="grid grid-cols-4 gap-px overflow-hidden rounded-sm border border-line bg-line text-center">
                  {[
                    { name: 'Small100', val: BANGLA_DIALECT_PROJECT.averages.small100 },
                    { name: 'NLLB', val: BANGLA_DIALECT_PROJECT.averages.nllb },
                    { name: 'mBART', val: BANGLA_DIALECT_PROJECT.averages.mbart },
                    { name: 'BanglaT5', val: BANGLA_DIALECT_PROJECT.averages.banglat5, best: true },
                  ].map((m) => (
                    <div
                      key={m.name}
                      className={`px-1.5 py-2 ${m.best ? 'bg-accent-soft' : 'bg-canvas'}`}
                    >
                      <p className="font-mono text-[9px] text-subtle">{m.name}</p>
                      <p
                        className={`mt-0.5 font-mono text-[11px] font-semibold tabular-nums ${
                          m.best ? 'text-accent' : 'text-ink'
                        }`}
                      >
                        {m.val}
                      </p>
                    </div>
                  ))}
                </div>

                <div className="mb-5 mt-4 flex flex-wrap gap-1.5">
                  {['Python', 'PyTorch', 'Transformers', 'SacreBLEU'].map((t) => (
                    <span
                      key={t}
                      className="rounded-sm bg-sand px-2 py-0.5 font-mono text-[10.5px] text-ink/80"
                    >
                      {t}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex items-center justify-between gap-2 border-t border-line pt-4">
                  <span className="font-mono text-[11px] text-subtle">Mymensingh: 77.53</span>
                  <a
                    href={BANGLA_DIALECT_PROJECT.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-[12.5px] font-medium text-accent transition-colors hover:text-ink"
                  >
                    View Repository
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </article>
          </Reveal>
        </div>

        {/* For More See GitHub */}
        <Reveal className="mt-6">
          <div className="flex flex-col items-start justify-between gap-4 rounded-sm border border-line bg-canvas px-5 py-4 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <Github className="h-4 w-4 shrink-0 text-accent" />
              <p className="text-[13.5px] text-muted">
                Looking for more repositories and experiments? Browse my complete project archive on GitHub.
              </p>
            </div>
            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-line-strong bg-surface px-4 py-2 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              See More on GitHub
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* 4. FUN PROJECTS */}
      <section id="fun-projects" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-28 scroll-mt-20">
        <Reveal>
          <SectionHeader
            index="03"
            label="Experiments & Side Projects"
            title="Fun Projects"
            description="A few useful web apps and side projects. Open any project to try its live version."
            action={
              <a
                href="https://github.com/Irfanuzzaman-Montasir?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-sm border border-line-strong bg-surface px-3 py-1.5 text-xs font-medium text-ink transition-colors hover:border-accent hover:text-accent"
              >
                GitHub Repositories
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            }
          />
        </Reveal>

        <div className="grid gap-5 md:grid-cols-3">
          {[
            {
              name: 'Sohoj Khamar',
              category: 'Agriculture',
              description: 'A farming focused web project built to make agricultural information and services easier to explore online.',
              details: ['Farm and agriculture focused', 'Accessible from the web'],
              url: 'https://shohoj-khamar-website.vercel.app/',
              number: '01',
            },
            {
              name: 'GermanVPD',
              category: 'Education Tool',
              description: 'Helps Bangladeshi students convert university CGPA to a German grade using the Modified Bavarian Formula.',
              details: ['Set maximum and minimum passing CGPA', 'Optional HSC / SSC GPA reference'],
              url: 'https://german-vpd-calculator.vercel.app/',
              number: '02',
            },
            {
              name: 'Jobtracking',
              category: 'Productivity Tool',
              description: 'A job application tracking app to keep an organized overview of your search and opportunities.',
              details: ['Keep applications organized', 'Track your job search in one place'],
              url: 'https://jobapplicationtracking-blond.vercel.app/',
              number: '03',
            },
          ].map((project, idx) => (
            <Reveal key={project.name} delay={idx * 60}>
              <article className="flex h-full flex-col rounded-sm border border-line bg-surface p-5">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.1em] text-accent tabular-nums">
                  {project.number} · Web App
                </span>
                <h3 className="mt-3 font-serif text-[1.55rem] leading-tight text-ink">
                  {project.name}
                </h3>
                <p className="mt-2 flex-1 text-[13.5px] leading-relaxed text-muted">
                  {project.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-line pt-4">
                  {project.details.map((detail) => (
                    <li key={detail} className="flex items-start gap-2 text-[12.5px] leading-relaxed text-muted">
                      <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      {detail}
                    </li>
                  ))}
                </ul>
                <a
                  href={project.url}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-5 inline-flex items-center gap-1.5 border-t border-line pt-4 text-[13px] font-medium text-accent transition-colors hover:text-ink"
                >
                  Visit Live Project
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. TECHNICAL EXPERTISE */}
      <section id="expertise" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-28 scroll-mt-20">
        <Reveal>
          <SectionHeader
            index="04"
            label="Capabilities"
            title="Technical Expertise"
            description="Practical toolkit applied across analytics dashboards, AI/ML experiments, relational backend architecture, reporting workflows, and verification prototypes."
          />

          <div className="neon-card grid gap-px overflow-hidden rounded-lg sm:grid-cols-2 lg:grid-cols-4">
            {SKILL_GROUPS.map((group) => (
              <div key={group.category} className="bg-surface p-6">
                <h3 className="font-serif text-xl text-ink">{group.category}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-muted">
                  {group.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-sm border border-line bg-canvas px-2.5 py-1 font-mono text-[11.5px] text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          {/* Newspaper-style Scrolling Skills Ticker */}
          <div className="mt-6 overflow-hidden rounded-lg border border-line bg-surface py-3.5">
            <div className="animate-marquee items-center gap-8 px-4">
              {[0, 1].map((dup) => (
                <div key={dup} className="flex shrink-0 items-center gap-8" aria-hidden={dup === 1}>
                  {[
                    { name: 'SQL', color: '#38BDF8' },
                    { name: 'Power BI', color: '#FBBF24' },
                    { name: 'Python', color: '#FFD43B' },
                    { name: 'MS Excel', color: '#22C55E' },
                    { name: 'MySQL', color: '#60A5FA' },
                    { name: 'Laravel', color: '#EF4444' },
                    { name: 'Pandas', color: '#A78BFA' },
                    { name: 'NumPy', color: '#38BDF8' },
                    { name: 'Flask', color: '#E4E4E7' },
                    { name: 'Tailwind CSS', color: '#22D3EE' },
                    { name: 'Streamlit', color: '#FB7185' },
                    { name: 'Solidity', color: '#A1A1AA' },
                    { name: 'Git & GitHub', color: '#F4F4F5' },
                  ].map((skill) => (
                    <div
                      key={`${dup}-${skill.name}`}
                      className="inline-flex shrink-0 items-center gap-2.5 font-mono text-xs font-medium tracking-wide text-ink"
                    >
                      <span
                        className="h-2 w-2 rounded-full"
                        style={{ backgroundColor: skill.color }}
                      />
                      <span>{skill.name}</span>
                      <span className="ml-4 text-line-strong">/</span>
                    </div>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* 5. ABOUT & EDUCATION */}
      <section id="about" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-28 scroll-mt-20">
        <Reveal>
          <SectionHeader
            index="05"
            label="Profile"
            title="About & Education"
          />

          <div className="grid gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              {PROFILE.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-[15.5px] leading-[1.72] text-muted"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-3">
                <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                  Focus Areas
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {PROFILE.interests.map((interest) => (
                    <span
                      key={interest}
                      className="rounded-sm border border-line-strong bg-surface px-3 py-1 text-xs font-medium text-ink"
                    >
                      {interest}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="neon-card rounded-lg p-6">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                    Education
                  </span>
                  <span className="font-mono text-[11px] text-subtle tabular-nums">
                    {PROFILE.education.period}
                  </span>
                </div>

                <h3 className="mt-4 font-serif text-2xl leading-snug text-ink">
                  {PROFILE.education.institution}
                </h3>
                <p className="mt-1 text-sm text-muted">{PROFILE.education.location}</p>

                <div className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-muted">Degree</span>
                    <span className="text-right font-medium text-ink">B.Sc. in CSE</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted">Major</span>
                    <span className="text-right font-medium text-ink">
                      {PROFILE.education.major}
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-muted">CGPA</span>
                    <span className="text-right font-mono font-semibold text-accent tabular-nums">
                      {PROFILE.education.cgpa}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 6. ACHIEVEMENTS & CERTIFICATIONS */}
      <section id="credentials" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-28 scroll-mt-20">
        <Reveal>
          <SectionHeader
            index="06"
            label="Recognition"
            title="Achievements & Certifications"
          />

          <div className="grid gap-10 lg:grid-cols-12">
            {/* Achievements Column */}
            <div className="lg:col-span-5">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                Honors &amp; Leadership
              </p>
              <div className="neon-card divide-y divide-line rounded-lg">
                {ACHIEVEMENTS.map((item) => (
                  <div key={item.title} className="p-5">
                    <div className="flex items-start justify-between gap-3">
                      <h3 className="font-serif text-lg leading-snug text-ink">{item.title}</h3>
                      <span className="shrink-0 font-mono text-[11px] text-accent tabular-nums">
                        {item.year}
                      </span>
                    </div>
                    <p className="mt-1 text-xs font-medium text-accent/90">{item.context}</p>
                    <p className="mt-2 text-[13px] leading-relaxed text-muted">{item.detail}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Certifications Column */}
            <div className="lg:col-span-7">
              <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                Technical Certification
              </p>
              {primaryCert && (
                <div className="neon-card mb-7 rounded-lg p-5 sm:flex sm:items-center sm:gap-6">
                  <button
                    type="button"
                    onClick={() =>
                      openLightbox(
                        [
                          {
                            src: primaryCert.previewUrl,
                            alt: `${primaryCert.title} (${primaryCert.issuer})`,
                            caption: `${primaryCert.title} · ${primaryCert.issuer} · Certificate ID: ${primaryCert.credentialId} · Duration: ${primaryCert.duration} · Issued ${primaryCert.date}`,
                            tag: primaryCert.issuer,
                          },
                        ],
                        0,
                      )
                    }
                    className="group relative block shrink-0 overflow-hidden rounded-sm border border-line bg-canvas sm:w-44 focus:outline-none focus:ring-2 focus:ring-accent"
                  >
                    <img
                      src={primaryCert.previewUrl}
                      alt={`${primaryCert.title} certificate`}
                      className="h-28 w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  </button>
                  <div className="mt-4 sm:mt-0">
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-accent" />
                      <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-accent">
                        {primaryCert.issuer}
                      </span>
                    </div>
                    <h3 className="mt-1.5 font-serif text-2xl text-ink">{primaryCert.title}</h3>
                    <p className="mt-1 font-mono text-xs text-muted tabular-nums">
                      {primaryCert.date} · {primaryCert.duration} · ID: {primaryCert.credentialId}
                    </p>
                    <p className="mt-1 text-xs text-subtle">Signed by {primaryCert.signatory}</p>
                  </div>
                </div>
              )}

              <p className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                Professional Development: Grameenphone Academy
              </p>
              <div className="grid gap-2.5 sm:grid-cols-2">
                {secondaryCerts.map((cert) => (
                  <a
                    key={cert.title}
                    href={cert.previewUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="group flex items-start justify-between gap-3 rounded-sm border border-line bg-surface px-4 py-3.5 transition-colors hover:border-accent"
                  >
                    <div>
                      <p className="text-[13.5px] font-medium text-ink group-hover:text-accent">
                        {cert.title}
                      </p>
                      <p className="mt-0.5 font-mono text-[11px] text-subtle tabular-nums">
                        {cert.date} · PDF
                      </p>
                    </div>
                    <ExternalLink className="mt-0.5 h-3.5 w-3.5 shrink-0 text-subtle group-hover:text-accent" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* 7. CONTACT & DOWNLOADABLE CV */}
      <section id="contact" className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 md:pb-24 scroll-mt-20">
        <Reveal>
          <div className="neon-card rounded-lg p-6 md:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <div className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.14em] text-muted">
                  <span className="font-medium text-accent tabular-nums">06</span>
                  <span className="h-px w-6 bg-line-strong" aria-hidden="true" />
                  <span>Contact</span>
                </div>
                <h2 className="font-serif text-3xl font-normal leading-tight text-ink md:text-[2.4rem]">
                  Let’s discuss data, AI/ML, or BI opportunities.
                </h2>
                <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-muted">
                  {PROFILE.availability}. Reach out directly by email or LinkedIn.
                </p>

                <div className="mt-6 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
                  >
                    <Mail className="h-4 w-4" />
                    Send Email
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-2 rounded-sm border border-line-strong bg-canvas px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-4 w-4 text-accent" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        Copy Email
                      </>
                    )}
                  </button>
                  <a
                    href={PROFILE.cvPath}
                    download={PROFILE.cvFileName}
                    className="inline-flex items-center gap-2 rounded-sm border border-line-strong bg-surface px-4 py-2.5 text-sm font-medium text-ink transition-colors hover:border-ink"
                  >
                    <FileText className="h-4 w-4" />
                    Download CV (PDF)
                  </a>
                </div>
              </div>

              <div className="divide-y divide-line rounded-sm border border-line bg-canvas lg:col-span-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between gap-3 px-4 py-3.5 text-sm transition-colors hover:bg-sand/70"
                >
                  <span className="inline-flex items-center gap-2.5 text-muted">
                    <Mail className="h-4 w-4 text-accent" />
                    Email
                  </span>
                  <span className="truncate font-mono text-xs text-ink">{PROFILE.email}</span>
                </a>
                <a
                  href={`tel:${PROFILE.phone}`}
                  className="flex items-center justify-between gap-3 px-4 py-3.5 text-sm transition-colors hover:bg-sand/70"
                >
                  <span className="inline-flex items-center gap-2.5 text-muted">
                    <Phone className="h-4 w-4 text-accent" />
                    Phone
                  </span>
                  <span className="font-mono text-xs text-ink tabular-nums">{PROFILE.phone}</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 px-4 py-3.5 text-sm transition-colors hover:bg-sand/70"
                >
                  <span className="inline-flex items-center gap-2.5 text-muted">
                    <Linkedin className="h-4 w-4 text-accent" />
                    LinkedIn
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-ink">
                    Profile
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                  </span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between gap-3 px-4 py-3.5 text-sm transition-colors hover:bg-sand/70"
                >
                  <span className="inline-flex items-center gap-2.5 text-muted">
                    <Github className="h-4 w-4 text-accent" />
                    GitHub
                  </span>
                  <span className="inline-flex items-center gap-1 font-mono text-xs text-ink">
                    Irfanuzzaman-Montasir
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                  </span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <Lightbox
        images={lightboxState.images}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChange={(nextIdx) => setLightboxState((prev) => ({ ...prev, index: nextIdx }))}
      />
    </>
  )
}
