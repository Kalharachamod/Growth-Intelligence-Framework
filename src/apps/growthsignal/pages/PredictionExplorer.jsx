import { useMemo, useState } from 'react'
import { Compass } from 'lucide-react'
import { PageHeader, GlassCard, SectionTitle, ResearchDisclaimer, OpportunityScoreRing } from '../components/ui'
import { ChannelSelector, PredictionCard, Field, Select } from '../components/widgets'
import FeatureContributionChart from '../components/FeatureContributionChart'
import { CHANNELS, channelById, opportunitiesForChannel } from '../data/mockData'

export default function PredictionExplorer() {
  const [channelId, setChannelId] = useState('aruna-lk')
  const opts = useMemo(() => opportunitiesForChannel(channelId), [channelId])
  const [optId, setOptId] = useState(opts[0].id)

  // keep a valid selection when the channel changes
  const current = opts.find((o) => o.id === optId) ?? opts[0]
  const channel = channelById[channelId]

  const onChannel = (id) => {
    setChannelId(id)
    setOptId(opportunitiesForChannel(id)[0].id)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Interactive Prediction"
        title="Prediction Explorer"
        subtitle="Select a channel and a candidate topic / format to see its channel-relative growth prediction and the features behind it."
      />

      <GlassCard className="p-6" hover={false}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <ChannelSelector channels={CHANNELS} value={channelId} onChange={onChannel} label="Selected channel" />
          <Field label="Selected topic / candidate">
            <Select value={current.id} onChange={setOptId}>
              {opts.map((o) => (
                <option key={o.id} value={o.id}>{o.topic} · {o.format}</option>
              ))}
            </Select>
          </Field>
          <div className="flex items-end">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-[12px] text-slate-400">
              <span className="text-slate-500">Channel tier: </span>
              <span className="font-semibold text-slate-200">{channel.tier}</span>
              <span className="mx-2 text-slate-700">|</span>
              <span className="text-slate-500">Upload pattern: </span>
              <span className="font-semibold text-slate-200">{current.uploadPattern}</span>
            </div>
          </div>
        </div>
      </GlassCard>

      <div className="mt-6">
        <PredictionCard opportunity={current} />
      </div>

      <GlassCard className="mt-6 p-6" hover={false}>
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center">
          <OpportunityScoreRing probability={current.probability} relativeScore={current.relativeScore} />
          <div className="flex-1">
            <SectionTitle className="mb-3">Reading this prediction</SectionTitle>
            <p className="text-[13.5px] leading-relaxed text-slate-400">
              {channel.name} historically averages{' '}
              <span className="font-semibold text-slate-200">{current.baseline.toLocaleString()} views</span> for a
              comparable video. The model predicts this candidate performs at about{' '}
              <span className="font-semibold text-cyan-300">{current.relativeScore.toFixed(2)}×</span> that baseline
              (≈ {current.predicted.toLocaleString()} views, projected) — an above-baseline probability of{' '}
              <span className="font-semibold text-cyan-300">{Math.round(current.probability * 100)}%</span>, classified as{' '}
              <span className="font-semibold text-slate-200">{current.opportunity.toUpperCase()}</span> opportunity with{' '}
              {current.confidence.toLowerCase()} confidence.
            </p>
            <p className="mt-3 text-[12px] leading-relaxed text-slate-500">
              This is a channel-relative statement. The same {current.relativeScore.toFixed(2)}× multiple on a larger
              channel would imply a very different absolute number — which is exactly why raw views are not the target.
            </p>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="mt-6 p-6" hover={false}>
        <FeatureContributionChart
          contributions={current.contributions}
          title="Why did the model predict this?"
        />
      </GlassCard>

      <ResearchDisclaimer className="mt-5">
        The output is a <span className="font-semibold">predicted probability of above-baseline performance</span> — an
        evidence-supported prediction, not a guaranteed outcome. Feature contributions are SHAP-style attributions and do
        not imply causal effects.
      </ResearchDisclaimer>
    </div>
  )
}
