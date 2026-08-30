import { useMemo, useState } from 'react'
import {
  RadarChart,
  Radar,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'
import { MessageSquare, PlaySquare, Target, Layers3, Gauge, ArrowRight } from 'lucide-react'
import { PageHeader, GlassCard, SectionTitle, ConfidenceBadge, ResearchDisclaimer } from '../components/ui'
import GapDetailModal from '../components/GapDetailModal'
import { CHANNELS, channelById, topicById, signalsForChannel } from '../data/mockData'

export default function ChannelAnalysis() {
  const [selectedId, setSelectedId] = useState('aruna-lk')
  const [selectedSignal, setSelectedSignal] = useState(null)
  const channel = channelById[selectedId]

  const signals = useMemo(() => signalsForChannel(selectedId), [selectedId])
  const macroSignals = signals.filter((s) => s.topicId !== 'behind-the-scenes')
  const topOpportunities = signals.slice(0, 3)
  const overallGap = signals[0]?.gap ?? 0

  const radarData = macroSignals
    .slice()
    .sort((a, b) => topicById[a.topicId].name.localeCompare(topicById[b.topicId].name))
    .map((s) => ({ topic: topicById[s.topicId].name, Demand: s.demand, Supply: s.supply }))

  return (
    <div>
      <PageHeader
        eyebrow="Per-Channel Intelligence"
        title="Channel Content-Gap Analysis"
        subtitle="Select a channel to see where audience demand most outpaces its current content supply."
        right={
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-xl border border-white/10 bg-navy-800/80 px-3.5 py-2.5 text-[13.5px] font-medium text-slate-200 outline-none focus:border-violet-500/50"
          >
            {CHANNELS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
        }
      />

      <GlassCard className="p-6" hover={false}>
        <div className="flex flex-wrap items-center gap-5">
          <div
            className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-[22px] font-extrabold"
            style={{ background: `${channel.color}1f`, color: channel.color, border: `1px solid ${channel.color}55` }}
          >
            {channel.name.slice(0, 2).toUpperCase()}
          </div>
          <div className="flex-1">
            <div className="text-[20px] font-extrabold text-white">{channel.name}</div>
            <div className="text-[12.5px] text-slate-500">
              {channel.category} · {channel.subscribersLabel} subscribers
            </div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Stat icon={PlaySquare} label="Videos Analysed" value={channel.videosAnalysed} />
            <Stat icon={MessageSquare} label="Comments Analysed" value={channel.commentsAnalysed.toLocaleString()} />
            <Stat icon={Target} label="Demand-Relevant" value={channel.demandComments.toLocaleString()} />
            <Stat icon={Layers3} label="Topics Detected" value={channel.topicsDetected} />
            <Stat icon={Gauge} label="Overall Gap Score" value={`+${overallGap.toFixed(1)}%`} accent />
          </div>
        </div>
      </GlassCard>

      <div className="mt-6 grid grid-cols-1 gap-5 lg:grid-cols-3">
        <RadarCard title="Channel Demand Profile" desc="Share of audience demand by topic." data={radarData} series={[{ key: 'Demand', color: '#a78bfa' }]} />
        <RadarCard title="Channel Content Supply" desc="Share of published content by topic." data={radarData} series={[{ key: 'Supply', color: '#5ad4ff' }]} />
        <RadarCard
          title="Demand vs. Supply"
          desc="Overlaid comparison — the gap between the two shapes is the opportunity signal."
          data={radarData}
          series={[
            { key: 'Demand', color: '#a78bfa' },
            { key: 'Supply', color: '#5ad4ff' },
          ]}
        />
      </div>

      <div className="mt-8">
        <SectionTitle className="mb-4">Top Opportunity Topics</SectionTitle>
        <div className="space-y-4">
          {topOpportunities.map((s, i) => (
            <GlassCard key={`${s.channelId}-${s.topicId}`} className="p-5">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                <div className="flex items-center gap-4 sm:w-64">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/10 text-[13px] font-extrabold text-violet-300">
                    #{i + 1}
                  </div>
                  <div>
                    <div className="text-[15px] font-bold text-white">{topicById[s.topicId].name}</div>
                    <div className="text-[11.5px] text-slate-500">
                      {topicById[s.topicId].icon} {s.gap >= 0 ? 'Potential opportunity' : 'Potential oversupply'}
                    </div>
                  </div>
                </div>

                <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
                  <MiniStat label="Demand" value={`${s.demand.toFixed(1)}%`} />
                  <MiniStat label="Supply" value={`${s.supply.toFixed(1)}%`} />
                  <MiniStat label="Gap" value={`${s.gap >= 0 ? '+' : ''}${s.gap.toFixed(1)}%`} strong={s.gap >= 0} />
                  <div>
                    <div className="kpi-label mb-1">Confidence</div>
                    <ConfidenceBadge level={s.confidence} />
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setSelectedSignal(s)}
                  className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-violet-500/30 bg-violet-500/10 px-4 py-2 text-[12.5px] font-semibold text-violet-300 transition hover:bg-violet-500/20"
                >
                  View Evidence <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </GlassCard>
          ))}
        </div>
      </div>

      <ResearchDisclaimer className="mt-8">
        This represents a potential content opportunity signal derived from comment-based demand mining and does not
        prove that publishing this topic will cause higher views or guaranteed growth.
      </ResearchDisclaimer>

      <GapDetailModal signal={selectedSignal} open={!!selectedSignal} onClose={() => setSelectedSignal(null)} />
    </div>
  )
}

function Stat({ icon: Icon, label, value, accent }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[0.02] px-4 py-2.5">
      <div className="flex items-center gap-1.5 text-[10.5px] uppercase tracking-wide text-slate-500">
        <Icon className="h-3 w-3" />
        {label}
      </div>
      <div className={`mt-0.5 text-[15px] font-bold ${accent ? 'text-violet-300' : 'text-white'}`}>{value}</div>
    </div>
  )
}

function MiniStat({ label, value, strong }) {
  return (
    <div>
      <div className="kpi-label mb-1">{label}</div>
      <div className={`text-[16px] font-extrabold ${strong ? 'text-violet-300' : 'text-slate-200'}`}>{value}</div>
    </div>
  )
}

function RadarCard({ title, desc, data, series }) {
  return (
    <GlassCard className="p-5" hover={false}>
      <SectionTitle className="mb-1 text-[12px]">{title}</SectionTitle>
      <p className="mb-2 mt-1 text-[11px] text-slate-500">{desc}</p>
      <ResponsiveContainer width="100%" height={240}>
        <RadarChart data={data} outerRadius="72%">
          <PolarGrid stroke="rgba(255,255,255,0.08)" />
          <PolarAngleAxis dataKey="topic" tick={{ fill: '#8792ab', fontSize: 10 }} />
          <PolarRadiusAxis tick={{ fill: '#5b6478', fontSize: 9 }} axisLine={false} />
          {series.map((s) => (
            <Radar key={s.key} name={s.key} dataKey={s.key} stroke={s.color} fill={s.color} fillOpacity={0.25} />
          ))}
          <Tooltip
            contentStyle={{ background: '#0e1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }}
            formatter={(v) => `${v}%`}
          />
          {series.length > 1 && <Legend wrapperStyle={{ fontSize: 11, color: '#c7d0e3' }} />}
        </RadarChart>
      </ResponsiveContainer>
    </GlassCard>
  )
}
