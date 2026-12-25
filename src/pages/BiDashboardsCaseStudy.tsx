import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2 } from 'lucide-react'
import {
  BI_DASHBOARDS,
  CARRYBEE_HUB_TABLE,
  type GalleryImage,
} from '../data/projects'
import { Lightbox } from '../components/Lightbox'
import { SeoHead } from '../components/SeoHead'

export function BiDashboardsCaseStudy() {
  const [lightboxState, setLightboxState] = useState<{
    images: GalleryImage[]
    index: number | null
  }>({ images: [], index: null })

  return (
    <>
      <SeoHead
        title="Data Analytics & BI Dashboards Case Study | Irfanuzzaman Montasir"
        description="Power BI CarryBee Operations Dashboard, Excel Call Center Analytics, and Sales Performance BI Dashboard with actual screenshots, DAX measures, data audits, and business recommendations."
      />

      <article className="mx-auto max-w-5xl px-5 pt-10 pb-20 sm:px-8 md:pt-14 md:pb-28">
        <Link
          to="/#dashboards"
          className="inline-flex items-center gap-2 text-[13px] font-medium text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Portfolio
        </Link>

        {/* Case Study Header */}
        <header className="mt-8 border-b border-line pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
            <span>Case Study 01 · Flagship</span>
            <span className="text-line-strong">·</span>
            <span className="text-muted">Power BI &amp; Microsoft Excel</span>
          </div>

          <h1 className="mt-4 font-serif text-4xl font-normal leading-[1.1] tracking-[-0.02em] text-ink md:text-[3.1rem]">
            Data Analytics &amp; Business Intelligence Dashboards
          </h1>

          <p className="mt-4 max-w-3xl text-[16.5px] leading-relaxed text-muted">
            A portfolio of three decision-focused analytics workbooks spanning delivery logistics operations, call-center quality, and multi-year sales variance, built to audit raw data defects before presenting KPIs and recommendations.
          </p>

          <div className="mt-7 flex flex-wrap gap-3">
            <a
              href="https://github.com/Irfanuzzaman-Montasir/powerbi-dashboards"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-ink px-4 py-2 text-[13px] font-medium text-canvas transition-colors hover:bg-accent"
            >
              powerbi-dashboards
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
            <a
              href="https://github.com/Irfanuzzaman-Montasir/excel-dashboards"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-sm border border-line-strong bg-surface px-4 py-2 text-[13px] font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              excel-dashboards
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Quick Overview Grid */}
          <div className="mt-8 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Role</p>
              <p className="mt-1 text-sm font-medium text-ink">Data Analyst (Solo)</p>
            </div>
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Tools</p>
              <p className="mt-1 text-sm font-medium text-ink">Power BI, DAX, Excel</p>
            </div>
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Scope</p>
              <p className="mt-1 text-sm font-medium text-ink">3 Dashboards · 7 Visuals</p>
            </div>
            <div className="bg-surface p-4">
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-subtle">Focus</p>
              <p className="mt-1 text-sm font-medium text-ink">Data Audit → Action</p>
            </div>
          </div>
        </header>

        {/* High-level Objectives & Contribution */}
        <section className="grid gap-8 border-b border-line py-10 md:grid-cols-2">
          <div>
            <h2 className="font-serif text-2xl text-ink">Objectives</h2>
            <ul className="mt-4 space-y-2.5 text-[14.5px] leading-relaxed text-muted">
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Convert raw operational logs, call exports, and monthly financials into clean, filterable executive dashboards.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Validate data integrity before modeling by flagging static columns, zero-filled averages, and log-row inflation.</span>
              </li>
              <li className="flex gap-2.5">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                <span>Tie every key metric to prioritized operational recommendations, constraints, and payback estimates.</span>
              </li>
            </ul>
          </div>
          <div>
            <h2 className="font-serif text-2xl text-ink">My Contribution</h2>
            <p className="mt-4 text-[14.5px] leading-relaxed text-muted">
              Designed and delivered all three dashboards end-to-end: raw data auditing and cleaning, relational table modeling and DAX measure authoring (Power BI), dynamic formula architecture with <code className="rounded-[2px] bg-sand px-1 font-mono text-[12.5px] text-ink">AVERAGEIFS</code> (Excel), dashboard layout design, interactive slicing, and written analytical recommendations grounded directly in source datasets.
            </p>
          </div>
        </section>

        {/* Individual Dashboard Deep-Dives */}
        {BI_DASHBOARDS.map((dash, sectionIdx) => (
          <section
            key={dash.id}
            id={dash.id}
            className="border-b border-line py-12 scroll-mt-20"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-accent">
                Dashboard 0{sectionIdx + 1} · {dash.tool}
              </span>
              <a
                href={dash.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 font-mono text-[11px] text-muted transition-colors hover:text-ink"
              >
                {dash.repoLabel}
                <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>

            <h2 className="mt-2 font-serif text-3xl text-ink md:text-[2.15rem]">{dash.title}</h2>
            <p className="mt-2 text-sm font-medium text-subtle">{dash.scope}</p>

            {/* KPI Strip */}
            <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line md:grid-cols-4">
              {dash.metrics.map((m) => (
                <div key={m.label} className="bg-surface p-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.08em] text-subtle">
                    {m.label}
                  </p>
                  <p className="mt-1 text-xl font-semibold tracking-tight text-ink tabular-nums">
                    {m.value}
                  </p>
                  {m.note && <p className="mt-0.5 text-xs text-muted">{m.note}</p>}
                </div>
              ))}
            </div>

            {/* Actual Screenshot Gallery */}
            <div
              className={`mt-7 grid gap-4 ${
                dash.images.length === 3 ? 'md:grid-cols-3' : 'md:grid-cols-2'
              }`}
            >
              {dash.images.map((img, idx) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setLightboxState({ images: dash.images, index: idx })}
                  className="group flex flex-col overflow-hidden rounded-sm border border-line bg-surface text-left transition-colors hover:border-accent focus:outline-none focus:ring-2 focus:ring-accent"
                >
                  <div className="aspect-[16/11] w-full overflow-hidden bg-white p-1.5">
                    <img
                      src={img.src}
                      alt={img.alt}
                      loading="lazy"
                      className="h-full w-full object-contain object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                  </div>
                  <div className="mt-auto flex items-center justify-between gap-2 border-t border-line px-3.5 py-2.5">
                    <span className="truncate text-xs font-medium text-ink">{img.tag}</span>
                    <Maximize2 className="h-3.5 w-3.5 shrink-0 text-accent" />
                  </div>
                </button>
              ))}
            </div>

            {/* Problem & Key Findings */}
            <div className="mt-8 grid gap-8 md:grid-cols-12">
              <div className="md:col-span-5">
                <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                  Business Problem
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-relaxed text-muted">{dash.problem}</p>

                <details className="mt-5 rounded-sm border border-line bg-canvas p-4">
                  <summary className="flex items-center justify-between gap-3 text-sm font-medium text-ink">
                    Data &amp; methodology <span className="text-accent">+</span>
                  </summary>
                  <div className="disclosure-content">
                  <ul className="mt-3 space-y-1.5 text-sm leading-relaxed text-muted">
                    {dash.technicalNotes.map((n) => (
                      <li key={n} className="flex gap-2">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-subtle" />
                        <span>{n}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-3 text-xs italic text-subtle">{dash.dataNote}</p>
                  </div>
                </details>
              </div>

              <div className="space-y-6 md:col-span-7">
                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                    Key Findings &amp; Data Audit
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-[14px] leading-relaxed text-muted">
                    {dash.highlights.map((h) => (
                      <li key={h} className="flex gap-2.5">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h3 className="font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                    Actionable Recommendations
                  </h3>
                  <div className="mt-2.5 divide-y divide-line rounded-sm border border-line bg-surface">
                    {dash.recommendations.map((rec) => (
                      <div key={rec.action} className="p-3.5">
                        <div className="flex items-start gap-2.5">
                          {rec.priority && (
                            <span className="mt-0.5 shrink-0 rounded-[2px] bg-accent-soft px-1.5 py-0.5 font-mono text-[10px] font-medium text-accent">
                              {rec.priority}
                            </span>
                          )}
                          <div>
                            <p className="text-[13.5px] font-medium text-ink">{rec.action}</p>
                            <p className="mt-1 text-[13px] leading-relaxed text-muted">
                              {rec.impact}
                            </p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Extra verified Hub table strictly for CarryBee */}
            {dash.id === 'carrybee' && (
              <details className="mt-8 rounded-sm border border-line bg-surface p-4 md:p-5">
                <summary className="flex items-center justify-between gap-3 font-medium text-ink">
                  Hub performance data <span className="text-accent">+</span>
                </summary>
                <div className="disclosure-content mt-3">
                <h3 className="mb-3 font-mono text-[11px] uppercase tracking-[0.12em] text-subtle">
                  CarryBee Hub Performance Summary (Oct 13–26, 2026)
                </h3>
                <div className="overflow-x-auto rounded-sm border border-line bg-surface">
                  <table className="w-full min-w-[740px] border-collapse text-left text-[13px]">
                    <thead>
                      <tr className="border-b border-line bg-canvas font-mono text-[10.5px] uppercase tracking-[0.06em] text-muted">
                        <th className="px-3.5 py-2.5 font-medium">Hub</th>
                        <th className="px-3 py-2.5 font-medium text-center">Cluster</th>
                        <th className="px-3 py-2.5 font-medium text-right">Agents</th>
                        <th className="px-3 py-2.5 font-medium text-right">Orders</th>
                        <th className="px-3 py-2.5 font-medium text-right">Return %</th>
                        <th className="px-3 py-2.5 font-medium text-right">W1 Util</th>
                        <th className="px-3 py-2.5 font-medium text-right">W2 Util</th>
                        <th className="px-3 py-2.5 font-medium text-right">Holds (Agent)</th>
                        <th className="px-3.5 py-2.5 font-medium text-right">W1→W2 Cost (BDT)</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line tabular-nums">
                      {CARRYBEE_HUB_TABLE.map((row) => (
                        <tr key={row.hub} className="hover:bg-canvas/60">
                          <td className="px-3.5 py-2.5 font-medium text-ink">{row.hub}</td>
                          <td className="px-3 py-2.5 text-center text-muted">{row.cluster}</td>
                          <td className="px-3 py-2.5 text-right text-muted">{row.agents}</td>
                          <td className="px-3 py-2.5 text-right text-ink">{row.orders}</td>
                          <td className="px-3 py-2.5 text-right text-muted">{row.returnRate}</td>
                          <td className="px-3 py-2.5 text-right text-muted">{row.w1Util}</td>
                          <td
                            className={`px-3 py-2.5 text-right font-medium ${
                              parseFloat(row.w2Util) > 85 ? 'text-accent' : 'text-ink'
                            }`}
                          >
                            {row.w2Util}
                          </td>
                          <td className="px-3 py-2.5 text-right text-muted">
                            {row.holds.toLocaleString()} ({row.agentHolds})
                          </td>
                          <td className="px-3.5 py-2.5 text-right text-ink">{row.cost}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                </div>
              </details>
            )}
          </section>
        ))}

        {/* Lessons Learned */}
        <section className="py-10">
          <h2 className="font-serif text-2xl text-ink">Results &amp; Lessons Learned</h2>
          <div className="mt-4 grid gap-4 md:grid-cols-3">
            {[
              {
                title: 'Audit Before Charting',
                body: 'Inspecting raw fields first prevented major reporting errors, including static talk-minute values and zero-filled CSAT ratings that would have silently distorted executive averages.',
              },
              {
                title: 'Separate Controllable Causes',
                body: 'Splitting agent-side from customer-side holds turned a high-level operations chart into a targeted 1.8-week payback intervention at Riverside.',
              },
              {
                title: 'Disclose Metric Caveats',
                body: 'Documenting synthetic data flags, profit-column discrepancies, and denominator rules builds credibility with technical reviewers and business stakeholders alike.',
              },
            ].map((l) => (
              <div key={l.title} className="rounded-sm border border-line bg-surface p-5">
                <h3 className="font-serif text-lg text-ink">{l.title}</h3>
                <p className="mt-2 text-[13.5px] leading-relaxed text-muted">{l.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Next Case Study */}
        <nav className="mt-6 flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-muted transition-colors hover:text-ink"
          >
            <ArrowLeft className="h-4 w-4" />
            All Projects
          </Link>
          <Link
            to="/projects/cholosave"
            className="inline-flex items-center gap-2 text-sm font-medium text-accent transition-colors hover:text-ink"
          >
            Next Case Study: CholoSave FinTech Platform
            <ArrowRight className="h-4 w-4" />
          </Link>
        </nav>
      </article>

      <Lightbox
        images={lightboxState.images}
        activeIndex={lightboxState.index}
        onClose={() => setLightboxState((prev) => ({ ...prev, index: null }))}
        onChange={(nextIdx) => setLightboxState((prev) => ({ ...prev, index: nextIdx }))}
      />
    </>
  )
}
