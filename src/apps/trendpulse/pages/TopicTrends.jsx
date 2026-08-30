import { useState } from 'react'
import { PageHeader, GlassCard, SectionTitle, ResearchDisclaimer, StatusBadge, ConfidenceBadge } from '../components/ui'
import { TopicCard } from '../components/widgets'
import TrendChart, { ChangepointMarker } from '../components/TrendChart'
import TopicDetailModal from '../components/TopicDetailModal'
import { TOPIC_TREND_CARDS, channelById, signalById } from '../data/mockData'

export default function TopicTrends() {
  const [selectedId, setSelectedId] = useState(TOPIC_TREND_CARDS[0].topicId)
  const [modalSignal, setModalSignal] = useState(null)

  const card = TOPIC_TREND_CARDS.find((c) => c.topicId === selectedId) ?? TOPIC_TREND_CARDS[0]
  const bestSignal = signalById[card.strongestSignalId]

  return (
    <div>
      <PageHeader
        eyebrow="Portfolio-Level View"
        title="Topic Trend Intelligence"
        subtitle="Each topic's strongest temporal signal across the portfolio, surfaced by hierarchical pooling."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {TOPIC_TREND_CARDS.map((c) => (
          <TopicCard key={c.topicId} card={c} selected={c.topicId === selectedId} onClick={() => setSelectedId(c.topicId)} />
        ))}
      </div>

      <GlassCard className="mt-6 p-6" hover={false}>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle>{card.icon} {card.topicName} — Detailed Time-Series Analysis</SectionTitle>
          {card.changeDate && <ChangepointMarker date={card.changeDate} />}
        </div>
        <p className="mb-4 text-[12.5px] text-slate-500">
          Representative curve: the strongest signal for this topic, currently on{' '}
          <span className="font-semibold text-slate-300">{channelById[card.strongestChannelId].name}</span>.
        </p>

        <div className="mb-4 grid grid-cols-2 gap-3 sm:grid-cols-5">
          <Fact label="Current" value={`${card.current.toFixed(1)}%`} accent />
          <Fact label="Historical" value={`${card.historical.toFixed(1)}%`} />
          <Fact label="Momentum" value={`${card.momentumLabel} (${card.momentumScore.toFixed(2)})`} />
          <Fact label="P(changepoint)" value={card.changepointProb.toFixed(2)} />
          <Fact label="Status" value={card.displayStatus} />
        </div>

        <TrendChart
          data={bestSignal.curve}
          baselineKey="baseline"
          lines={[
            { key: 'prevalence', name: 'Observed prevalence', color: card.color, highlight: true, dot: true },
            { key: 'smoothed', name: 'Smoothed trend', color: '#ffcc66', dash: '6 3' },
          ]}
          changepointDate={card.changeDateOnGrid}
          height={360}
        />

        <div className="mt-4 flex flex-wrap items-center gap-3">
          <StatusBadge status={bestSignal.status} />
          <ConfidenceBadge level={bestSignal.confidence} />
          <button
            type="button"
            onClick={() => setModalSignal(bestSignal)}
            className="inline-flex items-center gap-1.5 rounded-lg border border-amber-400/30 bg-amber-400/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-amber-300 transition hover:bg-amber-400/20"
          >
            Open full topic evidence
          </button>
        </div>
      </GlassCard>

      <ResearchDisclaimer className="mt-5">
        Topic status labels (EMERGING / STABLE / DECLINING) summarize statistical evidence of{' '}
        <span className="font-semibold">detected temporal change</span> in topic prevalence. They are not predictions
        that a topic will or will not become popular.
      </ResearchDisclaimer>

      <TopicDetailModal signal={modalSignal} open={!!modalSignal} onClose={() => setModalSignal(null)} />
    </div>
  )
}

function Fact({ label, value, accent }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3">
      <div className="text-[10px] uppercase tracking-wide text-slate-500">{label}</div>
      <div className={`mt-1 text-[14px] font-extrabold ${accent ? 'text-amber-300' : 'text-white'}`}>{value}</div>
    </div>
  )
}
