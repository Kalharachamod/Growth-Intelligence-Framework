import { Link } from 'react-router-dom'
import { BarChart, Bar, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer, CartesianGrid } from 'recharts'
import { Tv, MessageSquare, Target, Layers3, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react'
import { PageHeader, GlassCard, KpiCard, ConfidenceBadge, SectionTitle } from '../components/ui'
import {
  CHANNELS,
  RANKED_OPPORTUNITIES,
  AGGREGATE_TOPIC_PROFILE,
  KPI_SUMMARY,
  channelById,
  topicById,
} from '../data/mockData'

const totalComments = CHANNELS.reduce((sum, c) => sum + c.commentsAnalysed, 0)
const totalDemandComments = CHANNELS.reduce((sum, c) => sum + c.demandComments, 0)
const topOpportunity = RANKED_OPPORTUNITIES[0]

export default function Overview() {
  return (
    <div>
      <PageHeader
        title="DemandGap AI"
        subtitle="Quantifying what audiences want versus what channels currently provide."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <KpiCard icon={Tv} label="Channels Analysed" value={KPI_SUMMARY.channelsAnalysed} note="Media portfolio channels" delay={0} />
        <KpiCard icon={MessageSquare} label="Comments Analysed" value={totalComments.toLocaleString()} note="Across sampled channels" accent="electric" delay={40} />
        <KpiCard icon={Target} label="Demand-Relevant Comments" value={totalDemandComments.toLocaleString()} note="Requests + relevant questions" accent="cyan" delay={80} />
        <KpiCard icon={Layers3} label="Topic Clusters" value={KPI_SUMMARY.topicClusters} note={KPI_SUMMARY.topicClustersNote} delay={120} />
        <KpiCard
          icon={TrendingUp}
          label="Highest Content Gap"
          value={`${topicById[topOpportunity.topicId].name}`}
          note={`${channelById[topOpportunity.channelId].name} · +${topOpportunity.gap.toFixed(1)}pp`}
          accent="amber"
          delay={160}
        />
        <KpiCard icon={ShieldCheck} label="Data Confidence" value={KPI_SUMMARY.dataConfidence} note="Based on validated demand evidence" accent="electric" delay={200} />
      </div>

      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-1">Audience Demand vs. Content Supply</SectionTitle>
        <p className="mb-4 mt-1 text-[12.5px] text-slate-500">
          Portfolio-wide average, by topic. A wide gap between the two bars is the core research signal this component
          quantifies.
        </p>
        <ResponsiveContainer width="100%" height={340}>
          <BarChart data={AGGREGATE_TOPIC_PROFILE} layout="vertical" margin={{ left: 8, right: 24 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
            <XAxis type="number" unit="%" tick={{ fill: '#7f8cab', fontSize: 11 }} axisLine={false} tickLine={false} />
            <YAxis type="category" dataKey="name" width={100} tick={{ fill: '#c7d0e3', fontSize: 12, fontWeight: 600 }} axisLine={false} tickLine={false} />
            <Tooltip
              cursor={{ fill: 'rgba(255,255,255,0.04)' }}
              contentStyle={{ background: '#0e1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }}
              labelStyle={{ color: '#fff', fontWeight: 700 }}
              formatter={(v) => `${v}%`}
            />
            <Legend wrapperStyle={{ fontSize: 12, color: '#c7d0e3' }} />
            <Bar dataKey="demand" name="Audience Demand" fill="#a78bfa" radius={[0, 6, 6, 0]} />
            <Bar dataKey="supply" name="Content Supply" fill="#5ad4ff" radius={[0, 6, 6, 0]} />
          </BarChart>
        </ResponsiveContainer>

        <div className="mt-4 flex flex-wrap gap-3">
          {[RANKED_OPPORTUNITIES[0], RANKED_OPPORTUNITIES[1]].map((s) => (
            <div key={`${s.channelId}-${s.topicId}`} className="flex-1 min-w-[220px] rounded-xl border border-violet-500/25 bg-violet-500/[0.06] px-4 py-3">
              <div className="text-[12.5px] font-bold text-white">
                {topicById[s.topicId].name} <span className="text-slate-500">· {channelById[s.channelId].name}</span>
              </div>
              <div className="mt-1.5 flex gap-4 text-[12px] text-slate-400">
                <span>
                  Demand <b className="text-slate-200">{s.demand.toFixed(1)}%</b>
                </span>
                <span>
                  Supply <b className="text-slate-200">{s.supply.toFixed(1)}%</b>
                </span>
                <span className="font-bold text-violet-300">Gap +{s.gap.toFixed(1)}%</span>
              </div>
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mt-6 p-6" hover={false}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle>Top Content Opportunities</SectionTitle>
          <Link
            to="/demandgap/gap-explorer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-violet-300 transition hover:bg-violet-500/20"
          >
            Explore All Gaps <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-4 font-semibold">Rank</th>
                <th className="py-2.5 pr-4 font-semibold">Channel</th>
                <th className="py-2.5 pr-4 font-semibold">Topic</th>
                <th className="py-2.5 pr-4 font-semibold">Demand</th>
                <th className="py-2.5 pr-4 font-semibold">Supply</th>
                <th className="py-2.5 pr-4 font-semibold">Gap</th>
                <th className="py-2.5 pr-4 font-semibold">JS Divergence</th>
                <th className="py-2.5 pr-4 font-semibold">Wasserstein</th>
                <th className="py-2.5 pr-4 font-semibold">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {RANKED_OPPORTUNITIES.slice(0, 5).map((s, i) => (
                <tr key={`${s.channelId}-${s.topicId}`} className="border-b divider transition hover:bg-white/[0.03]">
                  <td className="py-3 pr-4 font-mono text-slate-500">{i + 1}</td>
                  <td className="py-3 pr-4 font-semibold text-white">{channelById[s.channelId].name}</td>
                  <td className="py-3 pr-4 text-slate-200">{topicById[s.topicId].name}</td>
                  <td className="py-3 pr-4 text-slate-300">{s.demand.toFixed(1)}%</td>
                  <td className="py-3 pr-4 text-slate-300">{s.supply.toFixed(1)}%</td>
                  <td className="py-3 pr-4 font-bold text-violet-300">+{s.gap.toFixed(1)}%</td>
                  <td className="py-3 pr-4 text-slate-300">{s.js.toFixed(2)}</td>
                  <td className="py-3 pr-4 text-slate-300">{s.wasserstein.toFixed(2)}</td>
                  <td className="py-3 pr-4">
                    <ConfidenceBadge level={s.confidence} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-3">Research Interpretation</SectionTitle>
        <p className="text-[13.5px] leading-relaxed text-slate-400">
          High demand with comparatively low content supply indicates a{' '}
          <span className="font-semibold text-slate-200">potential content opportunity</span>. The divergence score
          quantifies the overall mismatch between the two topic distributions rather than relying only on raw comment
          counts — a channel with more comments overall is not automatically judged to have a bigger gap.
        </p>
      </GlassCard>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
        {CHANNELS.map((c) => (
          <GlassCard key={c.id} className="flex flex-col items-center gap-1.5 px-3 py-4 text-center">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color, boxShadow: `0 0 10px ${c.color}` }} />
            <div className="text-[12.5px] font-bold text-white">{c.name}</div>
            <div className="text-[10.5px] text-slate-500">{c.status}</div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
