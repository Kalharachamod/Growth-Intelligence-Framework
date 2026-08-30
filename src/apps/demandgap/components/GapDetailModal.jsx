import { MessageSquareQuote, PlaySquare, Lightbulb } from 'lucide-react'
import { Modal, GapScoreCard, ConfidenceBadge, SectionTitle } from './ui'
import { channelById, topicById, snippetsFor, supplyClustersFor } from '../data/mockData'

// The "Gap Detail / Evidence Explorer" — reused from Gap Explorer, Channel
// Analysis's "View Evidence" button, and Topic Analysis.
export default function GapDetailModal({ signal, open, onClose }) {
  if (!signal) return null
  const channel = channelById[signal.channelId]
  const topic = topicById[signal.topicId]

  return (
    <Modal open={open} onClose={onClose} title={`${topic.name} — ${channel.name}`} wide>
      <div className="flex flex-col items-center gap-6 border-b border-white/10 pb-6 sm:flex-row">
        <GapScoreCard gap={signal.gap} size={172} stroke={13} />
        <div className="grid flex-1 grid-cols-2 gap-4 sm:grid-cols-3">
          <Stat label="Audience Demand" value={`${signal.demand.toFixed(1)}%`} />
          <Stat label="Content Supply" value={`${signal.supply.toFixed(1)}%`} />
          <Stat label="Jensen-Shannon" value={signal.js.toFixed(2)} />
          <Stat label="Wasserstein" value={signal.wasserstein.toFixed(2)} />
          <Stat label="Evidence" value={`${signal.evidence.toLocaleString()} comments`} />
          <div>
            <div className="kpi-label mb-1">Confidence</div>
            <ConfidenceBadge level={signal.confidence} />
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-violet-400" />
            <SectionTitle>Why was this identified?</SectionTitle>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-400">
            Audience demand for <span className="font-semibold text-slate-200">{topic.name}</span> is substantially{' '}
            {signal.gap >= 0 ? 'more concentrated' : 'less concentrated'} in this topic than {channel.name}'s observed
            content supply — a Jensen-Shannon divergence of {signal.js.toFixed(2)} and Wasserstein distance of{' '}
            {signal.wasserstein.toFixed(2)} indicate a {Math.abs(signal.gap) >= 8 ? 'substantial' : 'moderate'} mismatch
            between the two distributions.
          </p>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2">
            <MessageSquareQuote className="h-4 w-4 text-electric-400" />
            <SectionTitle>Demand Evidence</SectionTitle>
          </div>
          <div className="space-y-2">
            {snippetsFor(signal.topicId).map((s, i) => (
              <div key={i} className="rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2.5 text-[12.5px] italic text-slate-400">
                “{s}”
              </div>
            ))}
          </div>
          <p className="mt-2 text-[11px] text-slate-600">Anonymized comment samples.</p>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2">
            <PlaySquare className="h-4 w-4 text-cyan-300" />
            <SectionTitle>Supply Evidence</SectionTitle>
          </div>
          <div className="space-y-1.5">
            {supplyClustersFor(signal.channelId, signal.topicId).map((s, i) => (
              <div key={i} className="rounded-lg border border-white/10 bg-white/[0.02] px-3.5 py-2 text-[12.5px] text-slate-400">
                {s}
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3.5 text-[12px] leading-relaxed text-amber-200/90">
          <span className="font-semibold">Interpretation:</span> this represents a potential content opportunity signal
          derived from comment-based demand mining and topic divergence — it does not prove that publishing this topic
          will cause higher views, and it is not proof of guaranteed audience response.
        </div>
      </div>
    </Modal>
  )
}

function Stat({ label, value }) {
  return (
    <div>
      <div className="kpi-label mb-1">{label}</div>
      <div className="text-[16px] font-extrabold text-white">{value}</div>
    </div>
  )
}
