import { useMemo, useState } from 'react'
import { PageHeader, GlassCard, SectionTitle, ResearchDisclaimer, MomentumScoreRing, StatusBadge, ConfidenceBadge } from '../components/ui'
import { ChannelSelector, Field, Select } from '../components/widgets'
import TrendChart, { ChangepointMarker } from '../components/TrendChart'
import { CHANNELS, channelById, signalsForChannel } from '../data/mockData'

export default function MomentumExplorer() {
  const [channelId, setChannelId] = useState('aruna-lk')
  const signals = useMemo(() => signalsForChannel(channelId), [channelId])
  const [signalId, setSignalId] = useState(`${channelId}__lifestyle`)

  const current = signals.find((s) => s.id === signalId) ?? signals[0]
  const channel = channelById[channelId]

  const onChannel = (id) => {
    setChannelId(id)
    setSignalId(signalsForChannel(id)[0].id)
  }

  return (
    <div>
      <PageHeader
        eyebrow="Interactive Temporal Analysis"
        title="Topic Momentum Explorer"
        subtitle="Select a channel and topic to inspect its prevalence curve, smoothed trend and detected changepoint."
      />

      <GlassCard className="p-6" hover={false}>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          <ChannelSelector channels={CHANNELS} value={channelId} onChange={onChannel} label="Channel" />
          <Field label="Topic">
            <Select value={current.id} onChange={setSignalId}>
              {signals.map((s) => (
                <option key={s.id} value={s.id}>{s.topicName} — {s.status}</option>
              ))}
            </Select>
          </Field>
          <div className="flex items-end">
            <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5 text-[12px] text-slate-400">
              <span className="text-slate-500">Change date: </span>
              <span className="font-semibold text-slate-200">{current.changeDate ?? 'none detected'}</span>
            </div>
          </div>
        </div>
      </GlassCard>

      <GlassCard className="mt-6 p-6" hover={false}>
        <div className="mb-2 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle>{current.topicIcon} {current.topicName} — {channel.name}</SectionTitle>
          {current.changeDate && <ChangepointMarker date={current.changeDate} />}
        </div>
        <p className="mb-4 text-[12.5px] text-slate-500">
          Historical vs current topic prevalence, with a smoothed trend and the modelled normal baseline. The shaded band
          marks the post-changepoint period.
        </p>
        <TrendChart
          data={current.curve}
          baselineKey="baseline"
          lines={[
            { key: 'prevalence', name: 'Observed prevalence', color: current.topicColor, highlight: true, dot: true },
            { key: 'smoothed', name: 'Smoothed trend', color: '#ffcc66', dash: '6 3' },
          ]}
          changepointDate={current.changeDateOnGrid}
          height={400}
        />
      </GlassCard>

      <div className="mt-6 grid grid-cols-1 gap-4 lg:grid-cols-[220px_1fr]">
        <GlassCard className="flex items-center justify-center p-6" hover={false}>
          <MomentumScoreRing momentum={current.momentumScore} changepointProb={current.changepointProb} size={188} />
        </GlassCard>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <GlassCard className="p-5" hover={false}>
            <div className="kpi-label mb-1">Pre-Change Period</div>
            <div className="text-[13px] text-slate-500">Topic prevalence</div>
            <div className="mt-1 text-[26px] font-extrabold text-white">{current.preChangePeriod.toFixed(1)}%</div>
          </GlassCard>
          <GlassCard className="p-5" hover={false}>
            <div className="kpi-label mb-1">Post-Change Period</div>
            <div className="text-[13px] text-slate-500">Topic prevalence</div>
            <div className="mt-1 text-[26px] font-extrabold text-amber-300">{current.postChangePeriod.toFixed(1)}%</div>
          </GlassCard>
          <GlassCard className="p-5" hover={false}>
            <div className="kpi-label mb-1">Momentum</div>
            <div className="mt-2 text-[22px] font-extrabold text-white">
              {current.momentumPP >= 0 ? '+' : ''}{current.momentumPP.toFixed(1)} <span className="text-[13px] font-semibold text-slate-500">percentage points</span>
            </div>
            <div className="mt-2 text-[12px] text-slate-500">Momentum score {current.momentumScore.toFixed(2)}</div>
          </GlassCard>
          <GlassCard className="p-5" hover={false}>
            <div className="kpi-label mb-1">Changepoint Probability</div>
            <div className="mt-2 text-[22px] font-extrabold text-white">{current.changepointProb.toFixed(2)}</div>
            <div className="mt-2 flex gap-2"><StatusBadge status={current.status} /><ConfidenceBadge level={current.confidence} /></div>
          </GlassCard>
        </div>
      </div>

      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-3">Interpretation</SectionTitle>
        <p className="text-[13.5px] leading-relaxed text-slate-400">
          {current.changeDate ? (
            <>
              Topic prevalence shows evidence of a structural change around the detected changepoint
              ({current.changeDate}). The post-change trajectory indicates{' '}
              {current.status === 'Emerging'
                ? 'sustained upward momentum rather than a single isolated spike'
                : current.status === 'Declining'
                  ? 'a sustained decline rather than a temporary dip'
                  : 'a shift that has since stabilized'}
              .
            </>
          ) : (
            <>
              No changepoint was detected for this topic — the observed variation is consistent with normal fluctuation
              around the modelled baseline, so it is <span className="font-semibold text-slate-200">not</span> flagged as
              emerging.
            </>
          )}
        </p>
      </GlassCard>

      <ResearchDisclaimer className="mt-5">
        The system identifies statistical evidence of a{' '}
        <span className="font-semibold">detected temporal change</span> and a{' '}
        <span className="font-semibold">changepoint probability</span> — it does not claim causality or guarantee future
        popularity.
      </ResearchDisclaimer>
    </div>
  )
}
