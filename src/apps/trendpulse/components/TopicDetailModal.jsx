// Topic Detail / Evidence — the interactive detail modal opened from the
// Emerging Topics table, the Overview ranked list, Channel Analysis and
// Topic Trends.
import { Lightbulb } from 'lucide-react'
import { Modal, MomentumScoreRing, ConfidenceBadge, StatusBadge, SectionTitle, Stat } from './ui'
import TrendChart, { ChangepointMarker } from './TrendChart'
import { channelById } from '../data/mockData'

export default function TopicDetailModal({ signal, open, onClose }) {
  if (!signal) return null
  const ch = channelById[signal.channelId]
  const emerging = signal.status === 'Emerging'
  const momentumWord = signal.momentumScore >= 0.75 ? 'HIGH' : signal.momentumScore >= 0.45 ? 'MEDIUM' : 'LOW'

  return (
    <Modal open={open} onClose={onClose} title={`${signal.topicName} — ${ch.name}`} wide>
      <div className="flex flex-col gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <MomentumScoreRing momentum={signal.momentumScore} changepointProb={signal.changepointProb} size={180} stroke={13} />
        <div className="flex-1">
          <div className="kpi-label mb-1 text-slate-500">Emerging Momentum</div>
          <div className="flex items-center gap-3">
            <span className={`text-[32px] font-extrabold tracking-tight ${emerging ? 'text-amber-300' : 'text-slate-400'}`}>
              {emerging ? momentumWord : signal.status.toUpperCase()}
            </span>
            <StatusBadge status={signal.status} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <Stat label="Current Prevalence" value={`${signal.currentPrevalence.toFixed(1)}%`} accent />
            <Stat label="Historical Baseline" value={`${signal.historicalBaseline.toFixed(1)}%`} />
            <Stat label="Momentum Score" value={signal.momentumScore.toFixed(2)} />
            <Stat label="Changepoint Probability" value={signal.changepointProb.toFixed(2)} />
            <Stat label="Change Date" value={signal.changeDate ?? '—'} />
            <div>
              <div className="kpi-label mb-1">Confidence</div>
              <ConfidenceBadge level={signal.confidence} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <SectionTitle>Topic Prevalence Curve</SectionTitle>
            {signal.changeDate && <ChangepointMarker date={signal.changeDate} />}
          </div>
          <TrendChart
            data={signal.curve}
            baselineKey="baseline"
            lines={[
              { key: 'prevalence', name: 'Observed prevalence', color: signal.topicColor, highlight: true, dot: true },
              { key: 'smoothed', name: 'Smoothed trend', color: '#ffcc66', dash: '6 3' },
            ]}
            changepointDate={signal.changeDateOnGrid}
            height={300}
          />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3.5">
            <div className="kpi-label mb-1">Pre-Change Evidence</div>
            <div className="text-[20px] font-extrabold text-white">{signal.historicalBaseline.toFixed(1)}%</div>
            <div className="mt-1 text-[11.5px] text-slate-500">Topic prevalence before the detected changepoint</div>
          </div>
          <div className="rounded-xl border border-amber-400/25 bg-amber-400/[0.06] px-4 py-3.5">
            <div className="kpi-label mb-1">Post-Change Evidence</div>
            <div className="text-[20px] font-extrabold text-amber-200">{signal.currentPrevalence.toFixed(1)}%</div>
            <div className="mt-1 text-[11.5px] text-amber-200/70">Topic prevalence after the detected changepoint</div>
          </div>
        </div>

        <div>
          <div className="mb-2 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-amber-400" />
            <SectionTitle>Research Interpretation</SectionTitle>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-400">
            The observed topic trajectory for <span className="font-semibold text-slate-200">{signal.topicName}</span> on{' '}
            {ch.name} shows evidence of a structural change
            {signal.changeDate ? ` around ${signal.changeDate}` : ''} followed by{' '}
            {emerging ? 'sustained increased prevalence' : 'a return toward its prior level'}. This is treated as an{' '}
            {emerging ? 'emerging-momentum signal' : 'observed temporal change'} — supported by a changepoint probability
            of {signal.changepointProb.toFixed(2)} — rather than proof that the topic will continue growing indefinitely.
          </p>
        </div>

        <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3.5 text-[12px] leading-relaxed text-amber-200/90">
          <span className="font-semibold">Interpretation: </span>
          The system identifies statistical evidence of changing topic behaviour; it does not claim causality and does
          not guarantee future popularity.
        </div>
      </div>
    </Modal>
  )
}
