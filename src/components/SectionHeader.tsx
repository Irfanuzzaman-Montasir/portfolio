import type { ReactNode } from 'react'

interface SectionHeaderProps {
  index: string
  label: string
  title: string
  description?: string
  action?: ReactNode
}

export function SectionHeader({ index, label, title, description, action }: SectionHeaderProps) {
  return (
    <div className="pb-9">
      <div className="flex flex-col gap-5 md:flex-row md:items-end md:justify-between">
        <div className="max-w-2xl">
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-line bg-sand/70 px-3 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.08em] text-muted">
            <span className="text-accent tabular-nums">{index}</span>
            <span className="text-line-strong">/</span>
            <span>{label}</span>
          </div>
          <h2 className="font-sans text-3xl font-semibold leading-[1.15] tracking-[-0.025em] text-ink md:text-[2.35rem]">
            {title}
          </h2>
          {description && (
            <p className="mt-2.5 max-w-xl text-[15px] leading-relaxed text-muted">{description}</p>
          )}
        </div>
        {action && <div className="shrink-0">{action}</div>}
      </div>
    </div>
  )
}
