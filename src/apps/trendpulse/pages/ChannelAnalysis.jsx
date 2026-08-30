import { useMemo, useState } from 'react'
import { Users, Video, Layers3, Flame, GitBranch } from 'lucide-react'
import { PageHeader, GlassCard, SectionTitle, ConfidenceBadge, StatusBadge, ResearchDisclaimer } from '../components/ui'
import { ChannelSelector } from '../components/widgets'
import TrendChart, { ChangepointMarker } from '../components/TrendChart'
import TopicDetailModal from '../components/TopicDetailModal'
import { CHANNELS, channelById, signalsForChannel, DATES, rankScore, STATUS } from '../data/mockData'

export default function ChannelAnalysis() {
  const [channelId, setChannelId] = useState('aruna-lk')
  const ch = channelById[channelId]
  const signals = useMemo(
    () => [...signalsForChannel(channelId)].sort((a, b) => rankScore(b) - rankScore(a)),
    [channelId],
  )
  const [activeTopics, setActiveTopics] = useState(null)
  const [selected, setSelected] = useState(null)

  // default: show up to 5 topic curves
  const shown = activeTopics ?? signals.slice(0, 5).map((s) => s.topicId)

  const curveData = useMemo(() => {
    return DATES.map((date, i) => {
      const row = { date }
      signals.forEach((s) => {
        if (shown.includes(s.topicId)) row[s.topicId] = s.curve[i].prevalence
      })
      return row
    })
  }, [signals, shown])

  const emergingSignals = signals.filter((s) => s.status === STATUS.EMERGING)
  const latestChangepoint = signals
    .filter((s) => s.changeDate)
    .sort((a, b) => (a.changeDate < b.changeDate ? 1 : -1))[0]

  const lines = signals
    .filter((s) => shown.includes(s.topicId))
    .map((s) => ({ key: s.topicId, name: s.topicName, color: s.topicColor, highlight: s.status === STATUS.EMERGING }))

  const toggleTopic = (topicId) => {
    const base = activeTopics ?? signals.slice(0, 5).map((s) => s.topicId)
    setActiveTopics(base.includes(topicId) ? base.filter((t) => t !== topicId) : [...base, topicId])
  }

  return (
    <div>
      <PageHeader
        eyebrow="Per-Channel Intelligence"
        title="Channel Momentum Analysis"
        subtitle="Topic momentum curves and detected changepoints for a single channel."
        right={<ChannelSelector channels={CHANNELS} value={channelId} onChange={(id) => { setChannelId(id); setActiveTopics(null) }} label="" />}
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
            <MiniStat icon={Layers3} label="Topics Tracked" value={signals.length} />
            <MiniStat icon={Flame} label="Emerging Topics" value={emergingSignals.length} accent />
            <MiniStat icon={GitBranch} label="Latest Changepoint" value={latestChangepoint?.changeDate ?? '—'} />
          </div>
        </div>
      </GlassCard>

      <GlassCard className="mt-6 p-6" hover={false}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle>Topic Momentum Curves</SectionTitle>
          {latestChangepoint && <ChangepointMarker date={latestChangepoint.changeDate} label="Latest changepoint" />}
        </div>
        <div className="mb-4 flex flex-wrap gap-2">
          {signals.map((s) => {
            const on = shown.includes(s.topicId)
            return (
              <button
                key={s.topicId}
                type="button"
                onClick={() => toggleTopic(s.topicId)}
                className={`pill transition ${on ? '' : 'opacity-40'}`}
                style={{ color: s.topicColor, background: `${s.topicColor}1a`, borderColor: `${s.topicColor}4d` }}
              >
                {s.topicIcon} {s.topicName}
              </button>
            )
          })}
        </div>
        <TrendChart
          data={curveData}
          lines={lines}
          changepointDate={latestChangepoint?.changeDateOnGrid}
          changepointLabel="Latest changepoint"
          showPostArea={false}
          height={400}
        />
      </GlassCard>

      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-4">Channel Momentum Summary</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[720px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-4 font-semibold">Topic</th>
                <th className="py-2.5 pr-4 font-semibold">Current Trend</th>
                <th className="py-2.5 pr-4 font-semibold">Momentum</th>
                <th className="py-2.5 pr-4 font-semibold">Changepoint</th>
                <th className="py-2.5 pr-4 font-semibold">Confidence</th>
                <th className="py-2.5 pr-4 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody>
              {signals.map((s) => {
                const emerging = s.status === STATUS.EMERGING
                return (
                  <tr
                    key={s.id}
                    onClick={() => setSelected(s)}
                    className={`cursor-pointer border-b divider transition hover:bg-white/[0.03] ${emerging ? 'bg-amber-400/[0.05]' : ''}`}
                  >
                    <td className="py-3 pr-4 font-semibold text-white">{s.topicIcon} {s.topicName}</td>
                    <td className="py-3 pr-4 text-slate-300">{s.trendLabel}</td>
                    <td className={`py-3 pr-4 font-bold ${emerging ? 'text-amber-300' : 'text-slate-300'}`}>{s.momentumScore.toFixed(2)}</td>
                    <td className="py-3 pr-4 text-slate-400">
                      {s.changeDate ? <>{s.changeDate} · p={s.changepointProb.toFixed(2)}</> : '—'}
                    </td>
                    <td className="py-3 pr-4"><ConfidenceBadge level={s.confidence} /></td>
                    <td className="py-3 pr-4"><StatusBadge status={s.status} /></td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-slate-600">Emerging topics highlighted. Click a row for full evidence.</p>
      </GlassCard>

      <ResearchDisclaimer className="mt-5">
        Channel momentum curves describe historical topic prevalence and model-estimated changepoints. Topic prevalence
        scores are model estimates and do not guarantee future topic popularity.
      </ResearchDisclaimer>

      <TopicDetailModal signal={selected} open={!!selected} onClose={() => setSelected(null)} />
    </div>
  )
}

function MiniStat({ icon: Icon, label, value, accent }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] px-3.5 py-2.5">
      <div className="flex items-center gap-1.5 text-[10px] uppercase tracking-wide text-slate-500">
        <Icon className="h-3 w-3" />{label}
      </div>
      <div className={`mt-0.5 text-[13.5px] font-bold ${accent ? 'text-amber-300' : 'text-white'}`}>{value}</div>
    </div>
  )
}
