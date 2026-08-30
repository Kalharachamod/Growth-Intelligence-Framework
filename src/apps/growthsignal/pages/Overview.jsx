import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine, Cell,
} from 'recharts'
import { Tv, Video, Sparkles, TrendingUp, Gauge, ShieldCheck, ArrowRight } from 'lucide-react'
import { PageHeader, GlassCard, KpiCard, SectionTitle, OpportunityBadge, ConfidenceBadge, ResearchDisclaimer } from '../components/ui'
import { FlowNode, FlowArrow } from '../components/FlowDiagram'
import OpportunityDetailModal from '../components/OpportunityDetailModal'
import {
  KPI_SUMMARY, CHANNEL_OUTLOOK, RANKED_OPPORTUNITIES, CORE_PIPELINE, channelById,
} from '../data/mockData'

const chartData = CHANNEL_OUTLOOK.map((c) => ({
  name: c.name,
  uplift: c.relativeUplift,
  color: c.color,
  opportunity: c.opportunity,
}))

export default function Overview() {
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <PageHeader
        title={<>GrowthSignal <span className="text-gradient">AI</span></>}
        subtitle="Predict which content opportunities are likely to outperform each channel's own historical baseline — not which will get the most absolute views."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <KpiCard icon={Tv} label="Channels Analysed" value={KPI_SUMMARY.channelsAnalysed} note="Single owned media organization" delay={0} />
        <KpiCard icon={Video} label="Videos Analysed" value={KPI_SUMMARY.videosAnalysed.toLocaleString()} note="Historical public videos" accent="electric" delay={40} />
        <KpiCard icon={Sparkles} label="Predictions Generated" value={KPI_SUMMARY.predictionsGenerated.toLocaleString()} note="Scored candidate videos" accent="violet" delay={80} />
        <KpiCard icon={TrendingUp} label="High Opportunity Videos" value={KPI_SUMMARY.highOpportunityVideos} note={`of ${KPI_SUMMARY.predictionsGenerated.toLocaleString()} scored candidates`} accent="cyan" delay={120} />
        <KpiCard icon={Gauge} label="Model ROC-AUC" value={KPI_SUMMARY.modelRocAuc.toFixed(2)} note="XGBoost · time-based test set" accent="amber" delay={160} />
        <KpiCard icon={ShieldCheck} label="Data Confidence" value={KPI_SUMMARY.dataConfidence} note={KPI_SUMMARY.dataConfidenceNote} delay={200} />
      </div>

      {/* Core message strip */}
      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-4">The Research Contribution</SectionTitle>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
          {CORE_PIPELINE.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold ${
                  i === CORE_PIPELINE.length - 1
                    ? 'border-cyan-500/40 bg-cyan-500/10 text-cyan-200'
                    : 'border-white/10 bg-white/[0.03] text-slate-300'
                }`}
              >
                {label}
              </span>
              {i < CORE_PIPELINE.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-cyan-500/50" />}
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-slate-400">
          Component 1 is <span className="font-semibold text-slate-200">not</span> a “YouTube views prediction system”.
          It is a channel-relative growth-opportunity framework: for each smaller channel it asks{' '}
          <span className="font-semibold text-cyan-300">“is this likely to perform unusually well for this channel?”</span>
        </p>
      </GlassCard>

      {/* Main visualization */}
      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-1">Channel-Relative Performance</SectionTitle>
        <p className="mb-4 mt-1 text-[12.5px] text-slate-500">
          Each channel's strongest predicted opportunity, shown as relative uplift versus that channel's own historical
          baseline. The model evaluates expected performance relative to the channel's own historical behaviour — so a
          small channel and a large channel can both surface a strong opportunity.
        </p>
        <ResponsiveContainer width="100%" height={430}>
          <BarChart data={chartData} layout="vertical" margin={{ left: 8, right: 28 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
            <XAxis type="number" unit="%" tick={{ fill: '#7f8cab', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" width={120} tick={{ fill: '#c7d0e3', fontSize: 11.5, fontWeight: 600 }} axisLine={false} tickLine={false} />
            <ReferenceLine x={0} stroke="rgba(255,255,255,0.25)" />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.04)' }}
              contentStyle={{ background: '#0e1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }}
              labelStyle={{ color: '#fff', fontWeight: 700 }}
              formatter={(v, _n, p) => [`${v >= 0 ? '+' : ''}${v}% vs baseline`, p.payload.opportunity + ' opportunity']}
            />
            <Bar dataKey="uplift" radius={[0, 6, 6, 0]}>
              {chartData.map((d) => (
                <Cell key={d.name} fill={d.uplift >= 0 ? d.color : '#ff8a8a'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>

        <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
          {CHANNEL_OUTLOOK.slice(0, 3).map((c) => (
            <div key={c.channelId} className="rounded-xl border border-cyan-500/25 bg-cyan-500/[0.06] px-4 py-3">
              <div className="text-[12.5px] font-bold text-white">
                {channelById[c.channelId].name} <span className="text-slate-500">· {c.leadTopic}</span>
              </div>
              <div className="mt-1.5 flex flex-wrap gap-x-4 gap-y-1 text-[11.5px] text-slate-400">
                <span>Baseline <b className="text-slate-200">{c.baseline.toLocaleString()}</b></span>
                <span>Predicted <b className="text-slate-200">{c.predicted.toLocaleString()}</b></span>
                <span className="font-bold text-cyan-300">+{c.relativeUplift.toFixed(1)}%</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      {/* Top growth opportunities */}
      <GlassCard className="mt-6 p-6" hover={false}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle>Top Growth Opportunities</SectionTitle>
          <Link
            to="/growthsignal/growth-opportunities"
            className="inline-flex items-center gap-1.5 rounded-lg border border-cyan-500/30 bg-cyan-500/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-cyan-300 transition hover:bg-cyan-500/20"
          >
            Explore all opportunities <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[900px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-4 font-semibold">Rank</th>
                <th className="py-2.5 pr-4 font-semibold">Channel</th>
                <th className="py-2.5 pr-4 font-semibold">Video / Topic</th>
                <th className="py-2.5 pr-4 font-semibold">Format</th>
                <th className="py-2.5 pr-4 font-semibold">Baseline</th>
                <th className="py-2.5 pr-4 font-semibold">Predicted Relative Score</th>
                <th className="py-2.5 pr-4 font-semibold">P(Above-Baseline)</th>
                <th className="py-2.5 pr-4 font-semibold">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {RANKED_OPPORTUNITIES.slice(0, 8).map((o, i) => (
                <tr
                  key={o.id}
                  onClick={() => setSelected(o)}
                  className="cursor-pointer border-b divider transition hover:bg-white/[0.03]"
                >
                  <td className="py-3 pr-4 font-mono text-slate-500">{i + 1}</td>
                  <td className="py-3 pr-4 font-semibold text-white">{channelById[o.channelId].name}</td>
                  <td className="py-3 pr-4 text-slate-200">{o.topic}</td>
                  <td className="py-3 pr-4 text-slate-400">{o.format}</td>
                  <td className="py-3 pr-4 font-mono text-slate-300">{o.baseline.toLocaleString()}</td>
                  <td className="py-3 pr-4 font-bold text-cyan-300">{o.relativeScore.toFixed(2)}×</td>
                  <td className="py-3 pr-4 text-slate-300">{o.probability.toFixed(2)}</td>
                  <td className="py-3 pr-4"><ConfidenceBadge level={o.confidence} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-slate-600">Click any row for SHAP-explained detail.</p>
      </GlassCard>

      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-3">Research Interpretation</SectionTitle>
        <p className="text-[13.5px] leading-relaxed text-slate-400">
          A predicted <span className="font-semibold text-slate-200">70,000 views</span> for a video on a channel that
          historically averages 50,000 is a potential above-baseline opportunity. A predicted{' '}
          <span className="font-semibold text-slate-200">7,000 views</span> on a channel that averages 5,000 represents a
          comparably strong <span className="font-semibold text-cyan-300">relative</span> opportunity. Raw views are
          therefore not the primary comparison — the channel-relative probability is.
        </p>
      </GlassCard>

      <ResearchDisclaimer className="mt-5">
        GrowthSignal reports a <span className="font-semibold">predicted probability of above-baseline performance</span>,
        not a guaranteed outcome. Scores are associations in the data — they do not assert causality or that any specific
        video will succeed.
      </ResearchDisclaimer>

      <OpportunityDetailModal opportunity={selected} open={!!selected} onClose={() => setSelected(null)} />
    </div>
  )
}
