import { useMemo, useState } from 'react'
import {
  LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid, ReferenceLine, Legend,
} from 'recharts'
import { Users, Video, Activity, Gauge } from 'lucide-react'
import { PageHeader, GlassCard, SectionTitle, ConfidenceBadge, OpportunityBadge, ResearchDisclaimer } from '../components/ui'
import { ChannelSelector } from '../components/widgets'
import {
  CHANNELS, channelById, historyForChannel, topicPerformanceForChannel, formatPerformanceForChannel,
  opportunitiesForChannel, rankScore,
} from '../data/mockData'

export default function ChannelAnalysis() {
  const [channelId, setChannelId] = useState('aruna-lk')
  const ch = channelById[channelId]

  const history = useMemo(() => historyForChannel(channelId), [channelId])
  const topicRows = useMemo(() => topicPerformanceForChannel(channelId), [channelId])
  const formatRows = useMemo(() => formatPerformanceForChannel(channelId), [channelId])
  const lead = useMemo(
    () => opportunitiesForChannel(channelId).sort((a, b) => rankScore(b) - rankScore(a))[0],
    [channelId],
  )

  const growthStatus =
    ch.tier === 'Growing' ? 'Active growth opportunity' : ch.tier === 'Underperforming' ? 'Below-baseline — watch' : 'Stable vs baseline'

  return (
    <div>
      <PageHeader
        eyebrow="Per-Channel Intelligence"
        title="Channel Growth Analysis"
        subtitle="How each channel is tracking against its own historical baseline — and where its next relative opportunity sits."
        right={<ChannelSelector channels={CHANNELS} value={channelId} onChange={setChannelId} label="" />}
      />

      <GlassCard className="p-6" hover={false}>
        <div className="flex flex-wrap items-center gap-5">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-[20px] font-extrabold"
            style={{ background: `${ch.color}1f`, color: ch.color, border: `1px solid ${ch.color}55` }}
          >
            {ch.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="text-[20px] font-extrabold text-white">{ch.name}</div>
            <div className="text-[12.5px] text-slate-500">{ch.category}</div>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            <MiniStat icon={Users} label="Subscribers" value={ch.subscribersLabel} />
            <MiniStat icon={Video} label="Videos Analysed" value={ch.videosAnalysed.toLocaleString()} />
            <MiniStat icon={Gauge} label="Historical Baseline" value={`${ch.baseline.toLocaleString()}`} />
            <MiniStat icon={Activity} label="Recent Performance" value={`${ch.recentPerf.toFixed(2)}× baseline`} />
            <MiniStat icon={Activity} label="Growth Opportunity Status" value={growthStatus} accent />
          </div>
        </div>
      </GlassCard>

      {/* Historical performance baseline */}
      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-1">Historical Performance Baseline</SectionTitle>
        <p className="mb-4 mt-1 text-[12.5px] text-slate-500">
          Relative performance where <span className="font-mono text-slate-300">1.00</span> is the channel's own rolling
          baseline. The dashed segment is a forward predicted-opportunity band, not observed history.
        </p>
        <ResponsiveContainer width="100%" height={320}>
          <LineChart data={history} margin={{ left: 4, right: 16 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis dataKey="month" tick={{ fill: '#7f8cab', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis domain={[0.6, 1.6]} tick={{ fill: '#7f8cab', fontSize: 11 }} axisLine={false} tickLine={false} tickFormatter={(v) => `${v.toFixed(1)}×`} />
            <ReferenceLine y={1} stroke="#5ad4ff" strokeDasharray="4 4" label={{ value: 'Baseline', fill: '#5ad4ff', fontSize: 10, position: 'right' }} />
            <Tooltip
              contentStyle={{ background: '#0e1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }}
              labelStyle={{ color: '#fff', fontWeight: 700 }}
              formatter={(v, n) => (v == null ? ['—', n] : [`${v.toFixed(2)}×`, n])}
            />
            <Legend wrapperStyle={{ fontSize: 12, color: '#c7d0e3' }} />
            <Line type="monotone" dataKey="actual" name="Actual Performance" stroke="#3feee0" strokeWidth={2.4} dot={{ r: 3 }} connectNulls={false} />
            <Line type="monotone" dataKey="predictedLine" name="Predicted Opportunity" stroke="#a78bfa" strokeWidth={2.4} strokeDasharray="6 4" dot={{ r: 3 }} connectNulls />
          </LineChart>
        </ResponsiveContainer>
      </GlassCard>

      {/* Content performance by topic */}
      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-4">Content Performance by Topic</SectionTitle>
        <PerfTable rows={topicRows} firstCol="Topic" firstKey="topic" />
      </GlassCard>

      {/* Format performance */}
      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-1">Format Performance</SectionTitle>
        <p className="mb-4 mt-1 text-[12.5px] text-slate-500">
          Average relative performance per format — shown as a multiple of the channel's own baseline rather than raw
          views.
        </p>
        <PerfTable rows={formatRows} firstCol="Format" firstKey="format" />
      </GlassCard>

      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-3">Next Relative Opportunity</SectionTitle>
        <div className="flex flex-wrap items-center gap-4">
          <div className="text-[13.5px] text-slate-300">
            <span className="font-semibold text-white">{lead.topic}</span> · {lead.format} ·{' '}
            <span className="text-cyan-300 font-semibold">{lead.relativeScore.toFixed(2)}×</span> predicted vs baseline
            ({Math.round(lead.probability * 100)}% above-baseline probability)
          </div>
          <OpportunityBadge level={lead.opportunity} />
          <ConfidenceBadge level={lead.confidence} />
        </div>
      </GlassCard>

      <ResearchDisclaimer className="mt-5">
        Channel-relative performance metrics describe historical patterns and a model-estimated probability. They are
        model estimates and do not guarantee future channel growth.
      </ResearchDisclaimer>
    </div>
  )
}

function MiniStat({ icon: Icon, label, value, accent }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-slate-500">
        <Icon className="h-3 w-3" />{label}
      </div>
      <div className={`mt-0.5 text-[13.5px] font-bold ${accent ? 'text-cyan-300' : 'text-white'}`}>{value}</div>
    </div>
  )
}

function PerfTable({ rows, firstCol, firstKey }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] border-collapse text-left text-[13px]">
        <thead>
          <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
            <th className="py-2.5 pr-4 font-semibold">{firstCol}</th>
            <th className="py-2.5 pr-4 font-semibold">Videos</th>
            <th className="py-2.5 pr-4 font-semibold">Avg Relative Performance</th>
            <th className="py-2.5 pr-4 font-semibold">Above-Baseline Rate</th>
            <th className="py-2.5 pr-4 font-semibold">Opportunity</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => (
            <tr key={r[firstKey]} className="border-b divider transition hover:bg-white/[0.03]">
              <td className="py-3 pr-4 font-semibold text-white">{r[firstKey]}</td>
              <td className="py-3 pr-4 font-mono text-slate-400">{r.videos}</td>
              <td className={`py-3 pr-4 font-bold ${r.avgRelative >= 1 ? 'text-cyan-300' : 'text-red-300'}`}>{r.avgRelative.toFixed(2)}×</td>
              <td className="py-3 pr-4 text-slate-300">{Math.round(r.aboveRate * 100)}%</td>
              <td className="py-3 pr-4"><OpportunityBadge level={r.opportunity} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
