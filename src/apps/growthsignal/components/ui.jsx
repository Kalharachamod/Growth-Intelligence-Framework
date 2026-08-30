// Shared presentational primitives for the GrowthSignal AI component
// (Component 1). Mirrors the shape of the DemandGap AI / AudienceBridge AI
// ui.jsx files so the three components read as one research-product family,
// but kept as its own copy so each component can evolve independently.
//
// Primary accent for this component is cyan / teal (growth signal).
import { AlertTriangle, X } from 'lucide-react'

export function PageHeader({ eyebrow, title, subtitle, right = null }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end animate-fade-in">
      <div>
        {eyebrow && (
          <div className="kpi-label mb-2 text-cyan-400">{eyebrow}</div>
        )}
        <h1 className="text-[26px] font-extrabold tracking-tight text-white sm:text-[30px]">{title}</h1>
        {subtitle && <p className="mt-2 max-w-2xl text-[14px] leading-relaxed text-slate-400">{subtitle}</p>}
      </div>
      {right && <div className="shrink-0">{right}</div>}
    </div>
  )
}

export function GlassCard({ children, className = '', hover = true, as: As = 'div', ...rest }) {
  return (
    <As className={`glass ${hover ? 'glass-hover' : ''} rounded-2xl ${className}`} {...rest}>
      {children}
    </As>
  )
}

export function SectionTitle({ children, className = '' }) {
  return (
    <h2 className={`text-[13px] font-bold uppercase tracking-[0.08em] text-slate-300 ${className}`}>{children}</h2>
  )
}

const BADGE_TONES = {
  slate: 'text-slate-300 border-white/10 bg-white/[0.04]',
  cyan: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
  electric: 'text-electric-300 border-electric-500/30 bg-electric-500/10',
  violet: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
  amber: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
}

export function Badge({ children, tone = 'slate', className = '' }) {
  return <span className={`pill ${BADGE_TONES[tone] ?? BADGE_TONES.slate} ${className}`}>{children}</span>
}

export function ConfidenceBadge({ level }) {
  const cls = level === 'High' ? 'confidence-high' : level === 'Medium' ? 'confidence-medium' : 'confidence-low'
  return <span className={`pill ${cls}`}>{level} Confidence</span>
}

export function OpportunityBadge({ level }) {
  const map = {
    High: 'confidence-high',
    Medium: 'confidence-medium',
    Low: 'confidence-low',
  }
  return <span className={`pill ${map[level] ?? 'confidence-low'}`}>{level} Opportunity</span>
}

export function KpiCard({ icon: Icon, label, value, note, accent = 'cyan', delay = 0 }) {
  const accentMap = {
    cyan: 'from-cyan-400/20 to-cyan-400/0 text-cyan-300',
    electric: 'from-electric-500/20 to-electric-500/0 text-electric-400',
    violet: 'from-violet-500/20 to-violet-500/0 text-violet-400',
    amber: 'from-amber-400/20 to-amber-400/0 text-amber-300',
  }
  return (
    <GlassCard className="animate-scale-in p-5" style={{ animationDelay: `${delay}ms`, animationFillMode: 'backwards' }}>
      <div className="flex items-start justify-between">
        <div className="kpi-label">{label}</div>
        {Icon && (
          <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${accentMap[accent]}`}>
            <Icon className="h-4 w-4" strokeWidth={2.2} />
          </div>
        )}
      </div>
      <div className="mt-3 text-[24px] font-extrabold leading-none tracking-tight text-white">{value}</div>
      {note && <div className="mt-2 text-[12px] leading-snug text-slate-500">{note}</div>}
    </GlassCard>
  )
}

// A card wrapper for a chart, with a title + optional description + optional
// header-right slot.
export function ChartCard({ title, description, right, children, className = '' }) {
  return (
    <GlassCard className={`p-6 ${className}`} hover={false}>
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <SectionTitle>{title}</SectionTitle>
          {description && <p className="mt-1.5 max-w-2xl text-[12.5px] leading-relaxed text-slate-500">{description}</p>}
        </div>
        {right && <div className="shrink-0">{right}</div>}
      </div>
      {children}
    </GlassCard>
  )
}

export function ResearchDisclaimer({ children, className = '' }) {
  return (
    <div
      className={`flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3.5 text-[12.5px] leading-relaxed text-amber-200/90 ${className}`}
    >
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
      <p>{children}</p>
    </div>
  )
}

// The channel-relative opportunity ring — a probability dial (0–1) with the
// relative-uplift multiple in the centre.
export function OpportunityScoreRing({ probability, relativeScore, size = 208, stroke = 15, label = 'ABOVE-BASELINE PROBABILITY' }) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const pct = Math.max(0, Math.min(1, probability))
  const dash = circumference * pct
  const tone = pct >= 0.7 ? '#3feee0' : pct >= 0.55 ? '#5ad4ff' : '#7f8cab'

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="gsRing" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#5ad4ff" />
            <stop offset="55%" stopColor="#3feee0" />
            <stop offset="100%" stopColor="#a78bfa" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={radius} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          fill="none"
          stroke="url(#gsRing)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference - dash}`}
          style={{ transition: 'stroke-dasharray 0.9s cubic-bezier(0.16,1,0.3,1)', filter: `drop-shadow(0 0 10px ${tone}55)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="kpi-label text-slate-500">{label}</div>
        <div className="mt-1 text-[40px] font-extrabold leading-none tracking-tight text-white">
          {Math.round(probability * 100)}%
        </div>
        {relativeScore != null && (
          <div className="mt-1.5 text-[12px] font-semibold text-cyan-300">{relativeScore.toFixed(2)}× baseline</div>
        )}
      </div>
    </div>
  )
}

export function Modal({ open, onClose, title, children, wide = false }) {
  if (!open) return null
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm animate-fade-in"
      onClick={onClose}
    >
      <div
        className={`glass max-h-[88vh] w-full overflow-y-auto rounded-2xl p-6 shadow-glow animate-scale-in sm:p-8 ${
          wide ? 'max-w-3xl' : 'max-w-lg'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <h3 className="text-[18px] font-extrabold text-white">{title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-white/20 hover:text-white"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

// A right-hand-side / inline detail panel (non-modal) used to preview an
// opportunity next to a table.
export function DetailPanel({ title, onClose, children }) {
  return (
    <GlassCard className="p-6" hover={false}>
      <div className="mb-4 flex items-start justify-between gap-4">
        <SectionTitle>{title}</SectionTitle>
        {onClose && (
          <button
            type="button"
            onClick={onClose}
            aria-label="Close panel"
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition hover:border-white/20 hover:text-white"
          >
            <X className="h-3.5 w-3.5" />
          </button>
        )}
      </div>
      {children}
    </GlassCard>
  )
}

export function Stat({ label, value, accent = false }) {
  return (
    <div>
      <div className="kpi-label mb-1">{label}</div>
      <div className={`text-[16px] font-extrabold ${accent ? 'text-cyan-300' : 'text-white'}`}>{value}</div>
    </div>
  )
}
