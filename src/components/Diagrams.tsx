export function CholoSaveArchitectureDiagram() {
  return (
    <div className="overflow-x-auto rounded-sm border border-line bg-surface p-5 md:p-7">
      <div className="mb-4 flex items-center justify-between gap-4 border-b border-line pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          System Architecture · Verified from cholosave-swe
        </span>
        <span className="font-mono text-[11px] text-accent">Laravel 12 · MySQL · Flask AI</span>
      </div>

      <svg
        viewBox="0 0 860 300"
        className="w-full min-w-[680px] h-auto"
        role="img"
        aria-label="CholoSave system architecture connecting Blade and Tailwind frontend to Laravel 12 backend, MySQL database, SMTP OTP and DomPDF services, Pusher WebSocket chat, and Python Flask Groq AI microservice"
      >
        {/* Background subtle lane lines */}
        <defs>
          <marker id="arrow-cs" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#6F6E66" />
          </marker>
          <marker id="arrow-cs-accent" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M 0 1 L 10 5 L 0 9 z" fill="#1B4D4B" />
          </marker>
        </defs>

        {/* Client Layer */}
        <rect x="20" y="95" width="170" height="110" rx="4" fill="#F7F6F2" stroke="#1A1A19" strokeWidth="1.2" />
        <text x="36" y="122" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#1B4D4B" letterSpacing="1">CLIENT LAYER</text>
        <text x="36" y="146" fontFamily="Inter, sans-serif" fontSize="13" fontWeight="600" fill="#1A1A19">Blade + Tailwind v4</text>
        <text x="36" y="166" fontFamily="Inter, sans-serif" fontSize="11" fill="#57564F">Member &amp; Admin Portals</text>
        <text x="36" y="182" fontFamily="Inter, sans-serif" fontSize="11" fill="#57564F">Vite · JavaScript · Echo</text>

        {/* Arrow Client -> Laravel */}
        <line x1="190" y1="150" x2="252" y2="150" stroke="#1A1A19" strokeWidth="1.2" markerEnd="url(#arrow-cs)" />
        <text x="221" y="141" textAnchor="middle" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#57564F">HTTPS</text>

        {/* Core Backend */}
        <rect x="256" y="48" width="248" height="204" rx="4" fill="#E6EFEE" stroke="#1B4D4B" strokeWidth="1.4" />
        <text x="276" y="75" fontFamily="JetBrains Mono, monospace" fontSize="10" fill="#1B4D4B" letterSpacing="1">CORE APPLICATION</text>
        <text x="276" y="99" fontFamily="Inter, sans-serif" fontSize="14" fontWeight="600" fill="#1A1A19">Laravel 12 (PHP 8.2)</text>
        <text x="276" y="117" fontFamily="Inter, sans-serif" fontSize="11" fill="#57564F">Sanctum Auth · GroupAdminMiddleware</text>

        {/* Inner module pills */}
        <rect x="276" y="132" width="100" height="30" rx="3" fill="#FFFFFF" stroke="#C8C4B9" />
        <text x="326" y="151" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10.5" fill="#1A1A19">Groups &amp; Goals</text>

        <rect x="384" y="132" width="100" height="30" rx="3" fill="#FFFFFF" stroke="#C8C4B9" />
        <text x="434" y="151" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10.5" fill="#1A1A19">OTP Payments</text>

        <rect x="276" y="170" width="100" height="30" rx="3" fill="#FFFFFF" stroke="#C8C4B9" />
        <text x="326" y="189" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10.5" fill="#1A1A19">Loans &amp; Polls</text>

        <rect x="384" y="170" width="100" height="30" rx="3" fill="#FFFFFF" stroke="#C8C4B9" />
        <text x="434" y="189" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10.5" fill="#1A1A19">Investments</text>

        <rect x="276" y="208" width="208" height="28" rx="3" fill="#FFFFFF" stroke="#C8C4B9" />
        <text x="380" y="226" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="10.5" fill="#1A1A19">Leaderboards · Forum · Notifications</text>

        {/* Arrows to Right Services */}
        <line x1="504" y1="88" x2="574" y2="56" stroke="#6F6E66" strokeWidth="1.2" markerEnd="url(#arrow-cs)" />
        <line x1="504" y1="138" x2="574" y2="128" stroke="#6F6E66" strokeWidth="1.2" markerEnd="url(#arrow-cs)" />
        <line x1="504" y1="178" x2="574" y2="196" stroke="#1B4D4B" strokeWidth="1.2" markerEnd="url(#arrow-cs-accent)" />
        <line x1="504" y1="220" x2="574" y2="256" stroke="#6F6E66" strokeWidth="1.2" markerEnd="url(#arrow-cs)" />

        {/* MySQL */}
        <rect x="578" y="20" width="260" height="62" rx="4" fill="#F7F6F2" stroke="#C8C4B9" strokeWidth="1.2" />
        <text x="596" y="43" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#6F6E66" letterSpacing="1">DATABASE</text>
        <text x="596" y="61" fontFamily="Inter, sans-serif" fontSize="12.5" fontWeight="600" fill="#1A1A19">MySQL (25+ Eloquent Models)</text>
        <text x="596" y="75" fontFamily="Inter, sans-serif" fontSize="10.5" fill="#57564F">Groups · Contributions · Loans · Transactions</text>

        {/* Reporting & Mail */}
        <rect x="578" y="96" width="260" height="58" rx="4" fill="#F7F6F2" stroke="#C8C4B9" strokeWidth="1.2" />
        <text x="596" y="117" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#6F6E66" letterSpacing="1">DOCUMENTS &amp; VERIFICATION</text>
        <text x="596" y="136" fontFamily="Inter, sans-serif" fontSize="12.5" fontWeight="600" fill="#1A1A19">DomPDF &amp; SMTP OTP Mailables</text>
        <text x="596" y="148" fontFamily="Inter, sans-serif" fontSize="10.5" fill="#57564F">PDF Statements · PaymentOtp · PasswordReset</text>

        {/* AI Microservice */}
        <rect x="578" y="168" width="260" height="62" rx="4" fill="#FFFFFF" stroke="#1B4D4B" strokeWidth="1.3" />
        <text x="596" y="189" fontFamily="JetBrains Mono, monospace" fontSize="9.5" fill="#1B4D4B" letterSpacing="1">AI MICROSERVICE</text>
        <text x="596" y="207" fontFamily="Inter, sans-serif" fontSize="12.5" fontWeight="600" fill="#1A1A19">Flask + Groq (llama-3.3-70b)</text>
        <text x="596" y="222" fontFamily="Inter, sans-serif" fontSize="10.5" fill="#57564F">CORS · 10 req/min limiter · 5-min SHA-256 cache</text>

        {/* Realtime */}
        <rect x="578" y="242" width="260" height="44" rx="4" fill="#F7F6F2" stroke="#C8C4B9" strokeWidth="1.2" />
        <text x="596" y="261" fontFamily="Inter, sans-serif" fontSize="12" fontWeight="600" fill="#1A1A19">Pusher / WebSocket ChatServer</text>
        <text x="596" y="276" fontFamily="Inter, sans-serif" fontSize="10.5" fill="#57564F">Real-time group messaging &amp; events</text>
      </svg>
    </div>
  )
}

export function MrvPipelineDiagram() {
  const steps = [
    {
      step: '01',
      title: 'Wrap Training',
      mono: 'with mrv_run(...):',
      desc: 'Context manager auto-detects PyTorch / TF / JAX & CPU / RAM / GPU.',
      tone: 'neutral',
    },
    {
      step: '02',
      title: 'Measure Energy',
      mono: 'CodeCarbon CSV',
      desc: 'Tracks energy_kwh, co2_kg, and run duration via EmissionsTracker.',
      tone: 'neutral',
    },
    {
      step: '03',
      title: 'Build MRV JSON',
      mono: 'schema v0.1',
      desc: 'Standardizes experiment, training, hardware, emissions & UTC times.',
      tone: 'neutral',
    },
    {
      step: '04',
      title: 'Canonical Hash',
      mono: 'SHA-256 digest',
      desc: 'Drops integrity block, sorts keys, strips whitespace, UTF-8 hashes.',
      tone: 'accent',
    },
    {
      step: '05',
      title: 'Anchor On-Chain',
      mono: 'MRVRegistry.sol',
      desc: 'Stores (hash, timestamp, submitter) on local Ganache via Web3.py.',
      tone: 'accent',
    },
    {
      step: '06',
      title: 'Verify Report',
      mono: 'Streamlit UI',
      desc: 'Recomputes JSON hash, queries getMRV(id), outputs VALID / TAMPERED.',
      tone: 'dark',
    },
  ]

  return (
    <div className="rounded-sm border border-line bg-surface p-5 md:p-7">
      <div className="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-muted">
          Actual End-to-End Pipeline · Verified from src/greenmrv/
        </span>
        <span className="font-mono text-[11px] text-accent">Prototype · Local Ganache RPC</span>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((s) => (
          <div
            key={s.step}
            className={`flex flex-col rounded-sm border p-4 ${
              s.tone === 'accent'
                ? 'border-accent/40 bg-accent-soft/60'
                : s.tone === 'dark'
                  ? 'border-ink bg-ink text-canvas'
                  : 'border-line bg-canvas'
            }`}
          >
            <div className="flex items-center justify-between">
              <span
                className={`font-mono text-[11px] font-medium tabular-nums ${
                  s.tone === 'dark' ? 'text-canvas/70' : 'text-accent'
                }`}
              >
                STEP {s.step}
              </span>
              <span
                className={`font-mono text-[10px] ${
                  s.tone === 'dark' ? 'text-canvas/60' : 'text-muted'
                }`}
              >
                {s.mono}
              </span>
            </div>
            <h4
              className={`mt-2 font-serif text-lg ${
                s.tone === 'dark' ? 'text-canvas' : 'text-ink'
              }`}
            >
              {s.title}
            </h4>
            <p
              className={`mt-1.5 text-xs leading-relaxed ${
                s.tone === 'dark' ? 'text-canvas/80' : 'text-muted'
              }`}
            >
              {s.desc}
            </p>
          </div>
        ))}
      </div>
    </div>
  )
}
