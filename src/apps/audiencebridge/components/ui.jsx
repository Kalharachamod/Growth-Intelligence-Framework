// Shared small presentational primitives used across pages.
import { AlertTriangle } from 'lucide-react'

export function PageHeader({ eyebrow, title, subtitle, right }) {
  return (
    <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end animate-fade-in">
      <div>
        {eyebrow && <div className="kpi-label mb-2 text-electric-400">{eyebrow}</div>}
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

export function ConfidencePill({ level }) {
  const cls =
    level === 'High' ? 'confidence-high' : level === 'Medium' ? 'confidence-medium' : 'confidence-low'
  return <span className={`pill ${cls}`}>{level} Confidence</span>
}

export function TierPill({ label, color }) {
  return (
    <span
      className="pill"
      style={{ color, background: `${color}1a`, borderColor: `${color}4d` }}
    >
      {label}
    </span>
  )
}

export function KpiCard({ icon: Icon, label, value, note, accent = 'electric', delay = 0 }) {
  const accentMap = {
    electric: 'from-electric-500/20 to-electric-500/0 text-electric-400',
    cyan: 'from-cyan-400/20 to-cyan-400/0 text-cyan-300',
    violet: 'from-violet-500/20 to-violet-500/0 text-violet-400',
    amber: 'from-amber-400/20 to-amber-400/0 text-amber-300',
  }
  return (
    <GlassCard
      className="animate-scale-in p-5"
      style={{ animationDelay: `${delay}ms`, animationFillMode: 'backwards' }}
    >
      <div className="flex items-start justify-between">
        <div className="kpi-label">{label}</div>
        {Icon && (
          <div className={`flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br ${accentMap[accent]}`}>
            <Icon className="h-4 w-4" strokeWidth={2.2} />
          </div>
        )}
      </div>
      <div className="mt-3 text-[26px] font-extrabold leading-none tracking-tight text-white">{value}</div>
      {note && <div className="mt-2 text-[12.5px] text-slate-500">{note}</div>}
    </GlassCard>
  )
}

export function SectionTitle({ children, className = '' }) {
  return (
    <h2 className={`text-[13px] font-bold uppercase tracking-[0.08em] text-slate-300 ${className}`}>{children}</h2>
  )
}

export function ResearchDisclaimer({ children, className = '' }) {
  return (
    <div className={`flex items-start gap-3 rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3.5 text-[12.5px] leading-relaxed text-amber-200/90 ${className}`}>
      <AlertTriangle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
      <p>{children}</p>
    </div>
  )
}

export function ScoreRing({ score, size = 220, stroke = 16, label = 'AUDIENCE BRIDGE SCORE' }) {
  const radius = (size - stroke) / 2
  const circumference = 2 * Math.PI * radius
  const pct = Math.max(0, Math.min(1, score))
  const dash = circumference * pct

  const tierColor = pct >= 0.8 ? '#3feee0' : pct >= 0.55 ? '#5ad4ff' : '#7f8cab'

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg width={size} height={size} className="-rotate-90">
        <defs>
          <linearGradient id="scoreGradient" x1="0%" y1="0%" x2="100%" y2="100%">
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
          stroke="url(#scoreGradient)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={`${dash} ${circumference - dash}`}
          style={{ transition: 'stroke-dasharray 0.9s cubic-bezier(0.16,1,0.3,1)', filter: `drop-shadow(0 0 10px ${tierColor}55)` }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <div className="kpi-label text-slate-500">{label}</div>
        <div className="mt-1 text-[44px] font-extrabold leading-none tracking-tight text-white">
          {score.toFixed(2)}
        </div>
      </div>
    </div>
  )
}
