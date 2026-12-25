import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react'
import type { DashboardEntry, GalleryImage } from '../data/projects'

interface DashboardCardProps {
  dashboard: DashboardEntry
  variant?: 'featured' | 'grid'
  onOpenLightbox: (images: GalleryImage[], index: number) => void
}

export function DashboardCard({
  dashboard,
  variant = 'grid',
  onOpenLightbox,
}: DashboardCardProps) {
  const [selectedImgIdx, setSelectedImgIdx] = useState(0)
  const currentImg = dashboard.images[selectedImgIdx] ?? dashboard.images[0]

  if (variant === 'featured') {
    return (
      <article className="neon-card rounded-lg">
        <div className="grid gap-8 p-5 md:p-7 lg:grid-cols-12 lg:items-start">
          {/* Large Actual Screenshot Area */}
          <div className="lg:col-span-8">
            <div className="group relative overflow-hidden rounded-sm border border-line bg-canvas">
              <button
                type="button"
                onClick={() => onOpenLightbox(dashboard.images, selectedImgIdx)}
                className="block w-full cursor-zoom-in text-left focus:outline-none focus:ring-2 focus:ring-accent"
                aria-label={`Inspect full size: ${currentImg.alt}`}
              >
                <div className="aspect-[16/10] w-full overflow-hidden bg-white">
                  <img
                    src={currentImg.src}
                    alt={currentImg.alt}
                    className="h-full w-full object-contain object-top transition-transform duration-300 group-hover:scale-[1.015]"
                  />
                </div>
                <div className="flex items-center justify-between border-t border-line bg-surface px-4 py-2.5">
                  <span className="truncate pr-3 text-xs text-muted">{currentImg.tag}</span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] font-medium text-accent">
                    <Maximize2 className="h-3 w-3" />
                    Zoom
                  </span>
                </div>
              </button>
            </div>

            {dashboard.images.length > 1 && (
              <div className="mt-3 flex flex-wrap gap-2">
                {dashboard.images.map((img, idx) => (
                  <button
                    key={img.src}
                    type="button"
                    onClick={() => setSelectedImgIdx(idx)}
                    className={`flex items-center gap-2 rounded-sm border px-2.5 py-1.5 text-left transition-colors ${
                      idx === selectedImgIdx
                        ? 'border-accent bg-accent-soft/60 text-ink'
                        : 'border-line bg-canvas text-muted hover:border-line-strong hover:text-ink'
                    }`}
                  >
                    <img
                      src={img.src}
                      alt=""
                      className="h-7 w-10 rounded-[2px] border border-line/60 bg-white object-cover object-top"
                    />
                    <span className="text-[11px] font-medium">{img.tag}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Verified Summary & KPIs */}
          <div className="flex flex-col lg:col-span-4">
            <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
              <span>{dashboard.tool}</span>
              <span className="text-line-strong">·</span>
              <span className="text-muted">Dashboard 01</span>
            </div>

            <h3 className="mt-2 font-serif text-2xl leading-snug text-ink md:text-[1.75rem]">
              {dashboard.title}
            </h3>
            <p className="mt-2 text-[14px] leading-relaxed text-muted">{dashboard.subtitle}</p>

            <div className="mt-5 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line">
              {dashboard.metrics.map((m) => (
                <div key={m.label} className="bg-canvas p-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-subtle">
                    {m.label}
                  </p>
                  <p className="mt-1 font-sans text-lg font-semibold tracking-tight text-ink tabular-nums">
                    {m.value}
                  </p>
                  {m.note && <p className="mt-0.5 text-[11px] text-muted">{m.note}</p>}
                </div>
              ))}
            </div>

            <ul className="mt-5 space-y-2 text-[13px] leading-relaxed text-muted">
              {dashboard.highlights.slice(0, 2).map((item) => (
                <li key={item} className="flex gap-2">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-line pt-4">
              <Link
                to={`/projects/data-analytics-bi#${dashboard.id}`}
                className="inline-flex items-center gap-2 rounded-sm bg-accent px-4 py-2 text-[13px] font-medium text-white transition-colors hover:bg-accent-hover"
              >
                Read Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
              <a
                href={dashboard.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 text-[13px] font-medium text-muted transition-colors hover:text-ink"
              >
                {dashboard.repoLabel}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </article>
    )
  }

  return (
    <article className="neon-card flex h-full flex-col rounded-lg">
      {/* Screenshot Preview */}
      <div className="p-4 pb-0">
        <div className="group relative overflow-hidden rounded-sm border border-line bg-canvas">
          <button
            type="button"
            onClick={() => onOpenLightbox(dashboard.images, selectedImgIdx)}
            className="block w-full cursor-zoom-in text-left focus:outline-none focus:ring-2 focus:ring-accent"
            aria-label={`Inspect full size: ${currentImg.alt}`}
          >
            <div className="aspect-[16/10] w-full overflow-hidden bg-white">
              <img
                src={currentImg.src}
                alt={currentImg.alt}
                loading="lazy"
                className="h-full w-full object-contain object-top transition-transform duration-300 group-hover:scale-[1.02]"
              />
            </div>
            <div className="flex items-center justify-between border-t border-line bg-surface px-3.5 py-2">
              <span className="truncate pr-2 text-[11px] text-muted">{currentImg.tag}</span>
              <span className="inline-flex shrink-0 items-center gap-1 font-mono text-[10.5px] font-medium text-accent">
                <Maximize2 className="h-3 w-3" />
                Zoom
              </span>
            </div>
          </button>
        </div>

        {dashboard.images.length > 1 && (
          <div className="mt-2.5 flex flex-wrap gap-1.5">
            {dashboard.images.map((img, idx) => (
              <button
                key={img.src}
                type="button"
                onClick={() => setSelectedImgIdx(idx)}
                className={`flex items-center gap-1.5 rounded-sm border px-2 py-1 text-left transition-colors ${
                  idx === selectedImgIdx
                    ? 'border-accent bg-accent-soft/60 text-ink'
                    : 'border-line bg-canvas text-muted hover:border-line-strong hover:text-ink'
                }`}
              >
                <span className="text-[11px] font-medium">{img.tag}</span>
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Text & KPIs */}
      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.12em] text-accent">
          <span>{dashboard.tool}</span>
          <span className="text-line-strong">·</span>
          <span className="text-muted">GitHub Repo</span>
        </div>

        <h3 className="mt-2 font-serif text-2xl leading-snug text-ink">{dashboard.title}</h3>
        <p className="mt-1.5 text-[13.5px] leading-relaxed text-muted">{dashboard.subtitle}</p>

        <div className="mb-5 mt-4 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line">
          {dashboard.metrics.map((m) => (
            <div key={m.label} className="bg-canvas px-3 py-2.5">
              <p className="font-mono text-[9.5px] uppercase tracking-[0.08em] text-subtle">
                {m.label}
              </p>
              <p className="mt-0.5 text-[15px] font-semibold tracking-tight text-ink tabular-nums">
                {m.value}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
          <Link
            to={`/projects/data-analytics-bi#${dashboard.id}`}
            className="inline-flex items-center gap-1.5 text-[13px] font-medium text-accent transition-colors hover:text-ink"
          >
            View Case Study
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
          <a
            href={dashboard.repoUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1 text-[12.5px] font-medium text-muted transition-colors hover:text-ink"
          >
            {dashboard.repoLabel}
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </article>
  )
}
