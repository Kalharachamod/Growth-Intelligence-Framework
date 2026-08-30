import { useState } from 'react'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer, Legend } from 'recharts'
import { CheckCircle2, Info } from 'lucide-react'
import { PageHeader, GlassCard, SectionTitle, Badge } from '../components/ui'
import { DEMAND_PIPELINE_STEPS, INTENT_DISTRIBUTION, LANGUAGE_DISTRIBUTION, VALIDATION_SUMMARY } from '../data/mockData'

export default function DemandAnalysis() {
  const [activeStep, setActiveStep] = useState(0)
  const step = DEMAND_PIPELINE_STEPS[activeStep]

  return (
    <div>
      <PageHeader
        eyebrow="Pipeline Stage 1"
        title="Audience Demand Analysis"
        subtitle="From raw public comments to validated demand signals."
      />

      <GlassCard className="p-6" hover={false}>
        <SectionTitle className="mb-4">Comment → Demand Pipeline</SectionTitle>
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          {DEMAND_PIPELINE_STEPS.map((s, i) => {
            const active = i === activeStep
            return (
              <button
                key={s.title}
                type="button"
                onClick={() => setActiveStep(i)}
                className={`glass glass-hover rounded-xl px-4 py-4 text-left transition ${active ? 'shadow-glow-violet' : ''}`}
                style={active ? { borderColor: 'rgba(167,139,250,0.45)' } : undefined}
              >
                <div className={`font-mono text-[11px] font-extrabold ${active ? 'text-violet-300' : 'text-slate-600'}`}>
                  {String(i + 1).padStart(2, '0')}
                </div>
                <div className={`mt-1 text-[12.5px] font-bold leading-snug ${active ? 'text-white' : 'text-slate-300'}`}>{s.title}</div>
                <div className="mt-1 text-[10.5px] text-slate-500">{s.detail}</div>
              </button>
            )
          })}
        </div>

        <div className="mt-5 flex items-start gap-3 rounded-xl border border-violet-500/25 bg-violet-500/[0.06] px-4 py-3.5 animate-fade-in" key={activeStep}>
          <Info className="mt-0.5 h-4 w-4 shrink-0 text-violet-300" />
          <p className="text-[13px] leading-relaxed text-slate-300">{step.explanation}</p>
        </div>
      </GlassCard>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-2">
        <GlassCard className="p-6" hover={false}>
          <SectionTitle className="mb-1">Comment Intent Distribution</SectionTitle>
          <p className="mb-2 mt-1 text-[12px] text-slate-500">
            Only Content Request and relevant Question comments contribute to the audience-demand distribution.
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <PieChart>
              <Pie data={INTENT_DISTRIBUTION} dataKey="pct" nameKey="intent" innerRadius={62} outerRadius={96} paddingAngle={2}>
                {INTENT_DISTRIBUTION.map((d) => (
                  <Cell key={d.intent} fill={d.color} stroke="rgba(5,7,15,0.6)" strokeWidth={2} />
                ))}
              </Pie>
              <Tooltip
                contentStyle={{ background: '#0e1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }}
                formatter={(v) => `${v}%`}
              />
              <Legend
                layout="vertical"
                verticalAlign="middle"
                align="right"
                wrapperStyle={{ fontSize: 11.5, color: '#c7d0e3' }}
              />
            </PieChart>
          </ResponsiveContainer>
          <div className="mt-2 flex flex-wrap gap-2">
            <Badge tone="violet">Demand-relevant: Content Request + Question</Badge>
          </div>
        </GlassCard>

        <GlassCard className="p-6" hover={false}>
          <SectionTitle className="mb-1">Language Distribution</SectionTitle>
          <p className="mb-4 mt-1 text-[12px] text-slate-500">Share of demand-relevant comments by language.</p>
          <div className="space-y-4">
            {LANGUAGE_DISTRIBUTION.map((l) => (
              <div key={l.language}>
                <div className="mb-1.5 flex items-center justify-between text-[12.5px]">
                  <span className="font-semibold text-slate-200">{l.language}</span>
                  <span className="font-mono text-slate-400">{l.pct}%</span>
                </div>
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/[0.05]">
                  <div className="h-full rounded-full transition-all duration-700" style={{ width: `${l.pct}%`, background: l.color }} />
                </div>
              </div>
            ))}
          </div>

          <div className="mt-6">
            <SectionTitle className="mb-3">Validation Summary</SectionTitle>
            <div className="grid grid-cols-2 gap-3">
              <MiniStat label="Annotated Sample" value={`${VALIDATION_SUMMARY.annotatedSample} comments`} />
              <MiniStat label="Annotators" value={VALIDATION_SUMMARY.annotators} />
              <MiniStat label="Agreement" value={`${VALIDATION_SUMMARY.cohensKappa} Cohen's κ`} accent />
              <div className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5">
                <div className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-wide text-slate-500">
                  <CheckCircle2 className="h-3 w-3" />
                  Status
                </div>
                <div className="mt-0.5 text-[11.5px] font-semibold text-amber-300">Illustrative</div>
              </div>
            </div>
            <p className="mt-3 text-[11px] leading-relaxed text-slate-600">{VALIDATION_SUMMARY.status}</p>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

function MiniStat({ label, value, accent }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5">
      <div className="text-[10.5px] uppercase tracking-wide text-slate-500">{label}</div>
      <div className={`mt-0.5 text-[14px] font-extrabold ${accent ? 'text-violet-300' : 'text-white'}`}>{value}</div>
    </div>
  )
}
