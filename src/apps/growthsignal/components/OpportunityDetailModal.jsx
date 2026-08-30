// Opportunity Detail — the interactive detail modal opened from the Growth
// Opportunities table, the Overview ranked list and the Prediction Explorer.
import { Lightbulb, TrendingUp } from 'lucide-react'
import { Modal, OpportunityScoreRing, ConfidenceBadge, OpportunityBadge, SectionTitle, Stat } from './ui'
import FeatureContributionChart from './FeatureContributionChart'
import { channelById } from '../data/mockData'

export default function OpportunityDetailModal({ opportunity, open, onClose }) {
  if (!opportunity) return null
  const ch = channelById[opportunity.channelId]

  return (
    <Modal open={open} onClose={onClose} title={`${opportunity.topic} — ${ch.name}`} wide>
      <div className="flex flex-col gap-6 border-b border-white/10 pb-6 sm:flex-row sm:items-center">
        <OpportunityScoreRing
          probability={opportunity.probability}
          relativeScore={opportunity.relativeScore}
          size={180}
          stroke={13}
        />
        <div className="flex-1">
          <div className="kpi-label mb-1 text-slate-500">Growth Opportunity</div>
          <div className="flex items-center gap-3">
            <span
              className={`text-[32px] font-extrabold tracking-tight ${
                opportunity.opportunity === 'High'
                  ? 'text-cyan-300'
                  : opportunity.opportunity === 'Medium'
                    ? 'text-amber-300'
                    : 'text-slate-400'
              }`}
            >
              {opportunity.opportunity.toUpperCase()}
            </span>
            <OpportunityBadge level={opportunity.opportunity} />
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
            <Stat label="Historical baseline" value={`${opportunity.baseline.toLocaleString()}`} />
            <Stat label="Predicted relative score" value={`${opportunity.relativeScore.toFixed(2)}×`} accent />
            <Stat label="P(above-baseline)" value={`${Math.round(opportunity.probability * 100)}%`} />
            <Stat label="Format" value={opportunity.format} />
            <Stat label="Upload pattern" value={opportunity.uploadPattern} />
            <div>
              <div className="kpi-label mb-1">Confidence</div>
              <ConfidenceBadge level={opportunity.confidence} />
            </div>
          </div>
        </div>
      </div>

      <div className="mt-6 space-y-6">
        <div>
          <div className="mb-2 flex items-center gap-2">
            <Lightbulb className="h-4 w-4 text-cyan-400" />
            <SectionTitle>Why was this identified?</SectionTitle>
          </div>
          <p className="text-[13px] leading-relaxed text-slate-400">
            For <span className="font-semibold text-slate-200">{ch.name}</span>, historical videos matching this{' '}
            <span className="font-semibold text-slate-200">{opportunity.topic.toLowerCase()}</span> /{' '}
            {opportunity.format.toLowerCase()} pattern have tended to land{' '}
            {opportunity.relativeScore >= 1 ? 'above' : 'around'} the channel's own rolling baseline of{' '}
            {opportunity.baseline.toLocaleString()} views. Combined with the channel's recent momentum and engagement
            characteristics, the model estimates a{' '}
            <span className="font-semibold text-cyan-300">{Math.round(opportunity.probability * 100)}%</span> probability
            that a new video like this outperforms that baseline — an expected relative uplift of about{' '}
            <span className="font-semibold text-cyan-300">
              {opportunity.relativeUplift >= 0 ? '+' : ''}
              {opportunity.relativeUplift.toFixed(1)}%
            </span>
            .
          </p>
        </div>

        <FeatureContributionChart contributions={opportunity.contributions} />

        <div className="rounded-xl border border-amber-400/20 bg-amber-400/[0.06] px-4 py-3.5 text-[12px] leading-relaxed text-amber-200/90">
          <span className="font-semibold">Research interpretation: </span>
          This prediction indicates that the selected content characteristics are associated with a higher probability of
          outperforming the channel's own historical baseline. It is a channel-relative signal — not an absolute view
          forecast — and it does not guarantee future performance.
        </div>
      </div>
    </Modal>
  )
}
