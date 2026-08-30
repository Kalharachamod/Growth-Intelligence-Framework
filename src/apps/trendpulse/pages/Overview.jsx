import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Tv, Video, Layers3, Flame, GitBranch, ShieldCheck, ArrowRight } from 'lucide-react'
import { PageHeader, GlassCard, KpiCard, SectionTitle, ConfidenceBadge, ResearchDisclaimer, Badge } from '../components/ui'
import TrendChart, { ChangepointMarker } from '../components/TrendChart'
import TopicDetailModal from '../components/TopicDetailModal'
import {
  KPI_SUMMARY, OVERVIEW_TREND_DATA, OVERVIEW_SIGNALS, OVERVIEW_HIGHLIGHT, OVERVIEW_CHANNEL_ID,
  EMERGING_SIGNALS, CORE_PIPELINE, channelById, topicTypeById,
} from '../data/mockData'

const lines = OVERVIEW_SIGNALS.map((s) => ({
  key: s.topicId,
  name: topicTypeById[s.topicId].name,
  color: s.topicColor,
  highlight: s.topicId === OVERVIEW_HIGHLIGHT.topicId,
  dim: s.topicId !== OVERVIEW_HIGHLIGHT.topicId,
}))

export default function Overview() {
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <PageHeader
        title={<>TrendPulse <span className="text-gradient">AI</span></>}
        subtitle="Detect emerging topic momentum before it becomes obvious from raw growth percentages."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">
        <KpiCard icon={Tv} label="Channels Analysed" value={KPI_SUMMARY.channelsAnalysed} note="Single owned media organization" delay={0} />
        <KpiCard icon={Video} label="Videos Analysed" value={KPI_SUMMARY.videosAnalysed.toLocaleString()} note="Time-ordered public videos" accent="electric" delay={40} />
        <KpiCard icon={Layers3} label="Topics Tracked" value={KPI_SUMMARY.topicsTracked} note={KPI_SUMMARY.topicsTrackedNote} accent="violet" delay={80} />
        <KpiCard icon={Flame} label="Emerging Topics" value={KPI_SUMMARY.emergingTopics} note="Changepoint-detected topics" accent="amber" delay={120} />
        <KpiCard icon={GitBranch} label="Recent Changepoints" value={KPI_SUMMARY.recentChangepoints} note="Detected in the last ~2 periods" accent="cyan" delay={160} />
        <KpiCard icon={ShieldCheck} label="Data Confidence" value={KPI_SUMMARY.dataConfidence} note={KPI_SUMMARY.dataConfidenceNote} delay={200} />
      </div>

      {/* Core message */}
      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-4">The Research Contribution</SectionTitle>
        <div className="flex flex-wrap items-center gap-x-2 gap-y-3">
          {CORE_PIPELINE.map((label, i) => (
            <div key={label} className="flex items-center gap-2">
              <span
                className={`rounded-lg border px-3 py-1.5 text-[11.5px] font-semibold ${
                  i === CORE_PIPELINE.length - 1
                    ? 'border-amber-400/40 bg-amber-400/10 text-amber-200'
                    : 'border-white/10 bg-white/[0.03] text-slate-300'
                }`}
              >
                {label}
              </span>
              {i < CORE_PIPELINE.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-amber-500/50" />}
            </div>
          ))}
        </div>
        <p className="mt-4 text-[13px] leading-relaxed text-slate-400">
          Component 4 is <span className="font-semibold text-slate-200">not</span> a “trending topics dashboard”. It asks
          a harder question:{' '}
          <span className="font-semibold text-amber-300">
            has the underlying topic-generation process changed enough to indicate genuine emerging momentum?
          </span>{' '}
          — while accounting for channel-level variation, sparse observations and uncertainty.
        </p>
      </GlassCard>

      {/* Main visualization */}
      <GlassCard className="mt-6 p-6" hover={false}>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle>Emerging Topic Momentum</SectionTitle>
          <ChangepointMarker date={OVERVIEW_HIGHLIGHT.changeDate} />
        </div>
        <p className="mb-4 text-[12.5px] text-slate-500">
          Topic prevalence over time for <span className="font-semibold text-slate-300">{channelById[OVERVIEW_CHANNEL_ID].name}</span>.{' '}
          <span className="font-semibold text-amber-300">Lifestyle</span> is highlighted: its prevalence departs from the
          modelled baseline, a changepoint is detected, and the shaded band marks post-changepoint momentum.
        </p>
        <TrendChart
          data={OVERVIEW_TREND_DATA}
          lines={lines}
          baselineKey="baseline"
          changepointDate={OVERVIEW_HIGHLIGHT.changeDateOnGrid}
          height={430}
        />

        <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
          <MiniFact label="Topic" value="Lifestyle" />
          <MiniFact label="Momentum" value={OVERVIEW_HIGHLIGHT.momentumLabel} accent />
          <MiniFact label="Changepoint probability" value={OVERVIEW_HIGHLIGHT.changepointProb.toFixed(2)} />
          <MiniFact label="Confidence" value={OVERVIEW_HIGHLIGHT.confidence} />
        </div>
      </GlassCard>

      {/* Top emerging topics */}
      <GlassCard className="mt-6 p-6" hover={false}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle>Top Emerging Topics</SectionTitle>
          <Link
            to="/trendpulse/emerging-topics"
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-amber-300 transition hover:bg-amber-400/20"
          >
            Explore all emerging topics <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[920px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-4 font-semibold">Rank</th>
                <th className="py-2.5 pr-4 font-semibold">Channel</th>
                <th className="py-2.5 pr-4 font-semibold">Topic</th>
                <th className="py-2.5 pr-4 font-semibold">Momentum Score</th>
                <th className="py-2.5 pr-4 font-semibold">Changepoint Probability</th>
                <th className="py-2.5 pr-4 font-semibold">Change Date</th>
                <th className="py-2.5 pr-4 font-semibold">Pre/Post Trend</th>
                <th className="py-2.5 pr-4 font-semibold">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {EMERGING_SIGNALS.slice(0, 8).map((s, i) => (
                <tr key={s.id} onClick={() => setSelected(s)} className="cursor-pointer border-b divider transition hover:bg-white/[0.03]">
                  <td className="py-3 pr-4 font-mono text-slate-500">{i + 1}</td>
                  <td className="py-3 pr-4 font-semibold text-white">{channelById[s.channelId].name}</td>
                  <td className="py-3 pr-4 text-slate-200">{s.topicIcon} {s.topicName}</td>
                  <td className="py-3 pr-4 font-bold text-amber-300">{s.momentumScore.toFixed(2)}</td>
                  <td className="py-3 pr-4 text-slate-300">{s.changepointProb.toFixed(2)}</td>
                  <td className="py-3 pr-4 font-mono text-slate-400">{s.changeDate}</td>
                  <td className="py-3 pr-4"><Badge tone={s.trendLabel.startsWith('↑') ? 'amber' : 'slate'}>{s.trendLabel}</Badge></td>
                  <td className="py-3 pr-4"><ConfidenceBadge level={s.confidence} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-slate-600">Click a row for the full changepoint evidence.</p>
      </GlassCard>

      <ResearchDisclaimer className="mt-6">
        TrendPulse AI reports a <span className="font-semibold">changepoint probability</span> and an{' '}
        <span className="font-semibold">emerging topic signal</span> — statistical evidence of changing topic behaviour.
        It does not claim causality and does not guarantee that any topic will become popular.
      </ResearchDisclaimer>

      <TopicDetailModal signal={selected} open={!!selected} onClose={() => setSelected(null)} />
    </div>
  )
}

function MiniFact({ label, value, accent }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
      <div className="text-[10px] uppercase tracking-wide text-slate-500">{label}</div>
      <div className={`mt-1 text-[15px] font-extrabold ${accent ? 'text-amber-300' : 'text-white'}`}>{value}</div>
    </div>
  )
}
