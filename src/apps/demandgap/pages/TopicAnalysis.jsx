import { useMemo, useState } from 'react'
import { MessageSquareQuote, PlaySquare } from 'lucide-react'
import { PageHeader, GlassCard, SectionTitle, ConfidenceBadge } from '../components/ui'
import {
  TOPICS,
  AGGREGATE_TOPIC_PROFILE,
  topicAggregate,
  channelById,
  snippetsFor,
  supplyClustersFor,
} from '../data/mockData'

const CARD_TOPICS = TOPICS.filter((t) => t.id !== 'behind-the-scenes')

export default function TopicAnalysis() {
  const [activeId, setActiveId] = useState('lifestyle')
  const active = CARD_TOPICS.find((t) => t.id === activeId)

  const aggregate = useMemo(() => topicAggregate(activeId), [activeId])

  const coverageChannels = [...aggregate.rows].sort((a, b) => b.supply - a.supply).slice(0, 3)

  return (
    <div>
      <PageHeader
        eyebrow="Topic-Level Intelligence"
        title="Topic Intelligence"
        subtitle="Explore topic-level audience demand and content coverage across the portfolio."
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 xl:grid-cols-8">
        {CARD_TOPICS.map((t) => {
          const profile = AGGREGATE_TOPIC_PROFILE.find((p) => p.topicId === t.id)
          const active = t.id === activeId
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveId(t.id)}
              className={`glass glass-hover rounded-2xl px-3 py-4 text-center transition ${active ? 'shadow-glow-violet' : ''}`}
              style={active ? { borderColor: 'rgba(167,139,250,0.5)' } : undefined}
            >
              <div className="text-[24px]">{t.icon}</div>
              <div className={`mt-2 text-[11.5px] font-bold ${active ? 'text-white' : 'text-slate-300'}`}>{t.name}</div>
              <div className={`mt-1 text-[10.5px] font-bold ${profile.gap >= 0 ? 'text-violet-300' : 'text-slate-500'}`}>
                {profile.gap >= 0 ? '+' : ''}
                {profile.gap.toFixed(1)}%
              </div>
            </button>
          )
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[1.1fr_1fr]">
        <GlassCard className="p-6" hover={false}>
          <SectionTitle className="mb-4">
            {active.icon} {active.name} — Topic Profile
          </SectionTitle>
          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">
            <Stat label="Audience Demand" value={`${aggregate.demand.toFixed(1)}%`} />
            <Stat label="Content Supply" value={`${aggregate.supply.toFixed(1)}%`} />
            <Stat label="Gap" value={`${aggregate.gap >= 0 ? '+' : ''}${aggregate.gap.toFixed(1)}%`} accent={aggregate.gap >= 0} />
            <Stat label="Jensen-Shannon" value={aggregate.js.toFixed(2)} />
            <Stat label="Wasserstein" value={aggregate.wasserstein.toFixed(2)} />
            <div>
              <div className="kpi-label mb-1">Confidence</div>
              <ConfidenceBadge level={aggregate.confidence} />
            </div>
          </div>
          <p className="mt-3 text-[11.5px] text-slate-500">
            Evidence: <span className="font-semibold text-slate-300">{aggregate.evidence.toLocaleString()}</span>{' '}
            demand-relevant comments across the portfolio.
          </p>

          <div className="mt-6">
            <div className="mb-2 flex items-center gap-2">
              <MessageSquareQuote className="h-4 w-4 text-electric-400" />
              <SectionTitle>Example Demand Evidence</SectionTitle>
            </div>
            <div className="space-y-2">
              {snippetsFor(activeId).map((s, i) => (
                <div key={i} className="rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[12.5px] italic text-slate-400">
                  “{s}”
                </div>
              ))}
            </div>
            <p className="mt-2 text-[11px] text-slate-600">Anonymized — no viewer identities are stored.</p>
          </div>
        </GlassCard>

        <GlassCard className="p-6" hover={false}>
          <div className="mb-1 flex items-center gap-2">
            <PlaySquare className="h-4 w-4 text-cyan-300" />
            <SectionTitle>Content Coverage</SectionTitle>
          </div>
          <p className="mb-4 mt-1 text-[12px] text-slate-500">
            Channels currently publishing the most {active.name.toLowerCase()} content — representative video-topic
            clusters.
          </p>
          <div className="space-y-4">
            {coverageChannels.map((row) => {
              const channel = channelById[row.channelId]
              return (
                <div key={row.channelId} className="rounded-xl border border-white/10 bg-white/[0.02] p-4">
                  <div className="mb-2 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[13px] font-bold text-white">
                      <span className="h-2 w-2 rounded-full" style={{ background: channel.color }} />
                      {channel.name}
                    </div>
                    <span className="text-[11.5px] font-semibold text-slate-400">Supply {row.supply.toFixed(1)}%</span>
                  </div>
                  <div className="space-y-1">
                    {supplyClustersFor(row.channelId, activeId).map((c, i) => (
                      <div key={i} className="text-[12px] text-slate-500">
                        • {c}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </GlassCard>
      </div>
    </div>
  )
}

function Stat({ label, value, accent }) {
  return (
    <div>
      <div className="kpi-label mb-1">{label}</div>
      <div className={`text-[18px] font-extrabold ${accent ? 'text-violet-300' : 'text-white'}`}>{value}</div>
    </div>
  )
}
