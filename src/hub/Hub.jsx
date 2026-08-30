import { useNavigate } from 'react-router-dom'
import { Share2, LogOut, ArrowRight, ArrowDown, Lock, LayoutGrid, Globe, TrendingDown, Building2 } from 'lucide-react'
import { useAuth } from '../auth/AuthContext'
import { COMPONENTS, FRAMEWORK_FLOW } from '../registry'

const ACCENT = {
  electric: {
    ring: 'border-electric-500/30',
    glow: 'shadow-glow',
    icon: 'from-electric-500/25 to-electric-500/5 text-electric-300',
    tag: 'text-electric-300 border-electric-500/30 bg-electric-500/10',
    dot: 'bg-electric-400',
  },
  violet: {
    ring: 'border-violet-500/30',
    glow: 'shadow-glow-violet',
    icon: 'from-violet-500/25 to-violet-500/5 text-violet-300',
    tag: 'text-violet-300 border-violet-500/30 bg-violet-500/10',
    dot: 'bg-violet-400',
  },
  cyan: {
    ring: 'border-cyan-500/30',
    glow: 'shadow-glow',
    icon: 'from-cyan-500/25 to-cyan-500/5 text-cyan-300',
    tag: 'text-cyan-300 border-cyan-500/30 bg-cyan-500/10',
    dot: 'bg-cyan-400',
  },
  amber: {
    ring: 'border-amber-400/30',
    glow: 'shadow-glow',
    icon: 'from-amber-400/25 to-amber-400/5 text-amber-300',
    tag: 'text-amber-300 border-amber-400/30 bg-amber-400/10',
    dot: 'bg-amber-400',
  },
  slate: {
    ring: 'border-white/10',
    glow: '',
    icon: 'from-white/10 to-white/0 text-slate-400',
    tag: 'text-slate-400 border-white/10 bg-white/[0.04]',
    dot: 'bg-slate-500',
  },
}

const PREMISE_CHIPS = [
  { icon: Globe, label: 'Public data only', note: 'no private channel analytics' },
  { icon: TrendingDown, label: 'Underperforming channels', note: 'smaller / sparse channels' },
  { icon: Building2, label: 'One media organization', note: 'a single owned multi-channel portfolio' },
]

export default function Hub() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()
  const readyCount = COMPONENTS.filter((c) => c.status === 'ready').length

  return (
    <div className="app-bg min-h-screen w-full text-slate-200">
      <div className="mx-auto max-w-[1200px] px-6 py-10 sm:px-10">
        {/* Top bar */}
        <div className="mb-10 flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-3">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-electric-500 via-cyan-400 to-violet-500 shadow-glow">
              <LayoutGrid className="h-[18px] w-[18px] text-navy-950" strokeWidth={2.4} />
            </div>
            <div>
              <div className="text-[14px] font-bold leading-tight text-white">Growth Intelligence Framework</div>
              <div className="text-[11px] text-slate-500">Growth Intelligence Platform · 4 modules</div>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-[12.5px] text-slate-400 sm:inline">
              Signed in as <span className="font-semibold text-slate-200">{user?.name}</span>
            </span>
            <button
              type="button"
              onClick={logout}
              className="flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.03] px-3 py-1.5 text-[12px] font-semibold text-slate-400 transition hover:border-red-400/30 hover:text-red-300"
            >
              <LogOut className="h-3.5 w-3.5" />
              Sign out
            </button>
          </div>
        </div>

        {/* Hero — the research topic */}
        <div className="glass mb-8 overflow-hidden rounded-2xl p-8 shadow-glow animate-scale-in sm:p-10">
          <div className="kpi-label mb-3 text-electric-400">Media Analytics Platform</div>
          <h1 className="max-w-4xl text-[24px] font-extrabold leading-snug tracking-tight text-white sm:text-[30px]">
            A Public-Data-Driven <span className="text-gradient">Growth Intelligence Framework</span> for Underperforming
            YouTube Channels in a Multi-Channel Media Organization
          </h1>
          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {PREMISE_CHIPS.map((c) => (
              <div key={c.label} className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-3">
                <c.icon className="mt-0.5 h-4 w-4 shrink-0 text-electric-400" />
                <div>
                  <div className="text-[12.5px] font-bold text-white">{c.label}</div>
                  <div className="text-[11px] text-slate-500">{c.note}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Framework flow — the 4 components arranged as one pipeline */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.08em] text-slate-300">How the Framework Fits Together</h2>
          <span className="hidden text-[11px] text-slate-500 sm:inline">Demand → Momentum → Prediction → Audience Transfer</span>
        </div>
        <div className="glass mb-10 rounded-2xl p-6 sm:p-7">
          <div className="grid grid-cols-1 gap-3 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr]">
            {FRAMEWORK_FLOW.map((c, i) => {
              const accent = ACCENT[c.accent]
              return (
                <div key={c.id} className="contents">
                  <button
                    type="button"
                    onClick={() => navigate(c.path)}
                    className={`group rounded-xl border ${accent.ring} bg-white/[0.02] p-4 text-left transition hover:bg-white/[0.05]`}
                  >
                    <div className="flex items-center gap-2">
                      <span className={`h-2 w-2 rounded-full ${accent.dot}`} />
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                        Step {i + 1} · {c.pillar}
                      </span>
                    </div>
                    <div className="mt-2 text-[13.5px] font-extrabold text-white">{c.name}</div>
                    <div className="mt-1.5 text-[11.5px] leading-relaxed text-slate-400">{c.frameworkQuestion}</div>
                    <div className="mt-2.5 inline-flex items-center gap-1 text-[11px] font-semibold text-slate-500 transition group-hover:text-slate-300">
                      Open <ArrowRight className="h-3 w-3" />
                    </div>
                  </button>
                  {i < FRAMEWORK_FLOW.length - 1 && (
                    <div className="flex items-center justify-center py-1 text-slate-600 lg:py-0">
                      <ArrowRight className="hidden h-4 w-4 lg:block" />
                      <ArrowDown className="h-4 w-4 lg:hidden" />
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Component grid — by project Component number */}
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-[13px] font-bold uppercase tracking-[0.08em] text-slate-300">Platform Modules</h2>
          <span className="pill confidence-high">{readyCount} active</span>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          {[...COMPONENTS]
            .sort((a, b) => a.order - b.order)
            .map((c, i) => {
              const accent = ACCENT[c.accent]
              const ready = c.status === 'ready'
              return (
                <div
                  key={c.id}
                  className={`glass ${ready ? 'glass-hover' : ''} animate-scale-in rounded-2xl border p-6 ${accent.ring}`}
                  style={{ animationDelay: `${i * 70}ms`, animationFillMode: 'backwards' }}
                >
                  <div className="flex items-start justify-between gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br ${accent.icon}`}>
                      {ready ? <Share2 className="h-5 w-5" strokeWidth={2.2} /> : <Lock className="h-5 w-5" strokeWidth={2.2} />}
                    </div>
                    <div className="flex flex-col items-end gap-1.5">
                      <span className={`pill ${accent.tag}`}>Component {c.order} · {ready ? 'Ready' : 'Coming Soon'}</span>
                      <span className="text-[10px] font-bold uppercase tracking-[0.1em] text-slate-500">
                        Pillar · {c.pillar}
                      </span>
                    </div>
                  </div>

                  <h3 className="mt-4 text-[17px] font-extrabold text-white">{c.name}</h3>
                  <div className="mt-0.5 text-[12px] font-semibold text-slate-400">{c.tagline}</div>

                  <div className="mt-3 rounded-lg border border-white/[0.07] bg-white/[0.02] px-3 py-2 text-[12px] font-medium text-slate-300">
                    “{c.frameworkQuestion}”
                  </div>

                  <p className="mt-3 min-h-[54px] text-[12.5px] leading-relaxed text-slate-500">{c.contributes}</p>

                  <button
                    type="button"
                    disabled={!ready}
                    onClick={() => ready && navigate(c.path)}
                    className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-[12.5px] font-bold transition ${
                      ready
                        ? 'bg-white/[0.06] text-white hover:bg-white/[0.1]'
                        : 'cursor-not-allowed bg-white/[0.02] text-slate-600'
                    }`}
                  >
                    {ready ? (
                      <>
                        Open Component <ArrowRight className="h-3.5 w-3.5" />
                      </>
                    ) : (
                      <>
                        <Lock className="h-3.5 w-3.5" /> Coming Soon
                      </>
                    )}
                  </button>
                </div>
              )
            })}
        </div>
      </div>
    </div>
  )
}
