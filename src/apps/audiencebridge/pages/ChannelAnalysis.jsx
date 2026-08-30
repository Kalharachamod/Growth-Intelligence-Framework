import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Users, PlaySquare, Activity, Sparkles, ArrowRight } from 'lucide-react'
import { PageHeader, GlassCard, ConfidencePill, SectionTitle, ResearchDisclaimer } from '../components/ui'
import { CHANNELS, channelById, bridgesForChannel, bridgeTier } from '../data/mockData'
import { generateChannelInsight } from '../utils/scoring'

export default function ChannelAnalysis() {
  const [selectedId, setSelectedId] = useState('aruna-lk')
  const channel = channelById[selectedId]
  const ranked = bridgesForChannel(selectedId).sort((a, b) => b.bridgeScore - a.bridgeScore)
  const insight = generateChannelInsight(channel, ranked, channelById)

  return (
    <div>
      <PageHeader
        eyebrow="Per-Channel Intelligence"
        title="Channel Growth Bridge Analysis"
        subtitle="Select a channel to see its strongest potential audience bridges, ranked by diffusion-based connectivity."
        right={
          <select
            value={selectedId}
            onChange={(e) => setSelectedId(e.target.value)}
            className="rounded-xl border border-white/10 bg-navy-800/80 px-3.5 py-2.5 text-[13.5px] font-medium text-slate-200 outline-none focus:border-electric-500/50"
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
            <div className="text-[12.5px] text-slate-500">{channel.category}</div>
          </div>
          <div className="flex flex-wrap gap-3">
            <Stat icon={Users} label="Subscribers" value={channel.subscribersLabel} />
            <Stat icon={PlaySquare} label="Videos" value={channel.videosLabel} />
            <Stat icon={Activity} label="Channel Status" value={channel.status} accent />
          </div>
        </div>
      </GlassCard>

      <div className="mt-8">
        <SectionTitle className="mb-4">Best Potential Bridges</SectionTitle>
        <div className="space-y-4">
          {ranked.map((b, i) => {
            const other = channelById[b.otherId]
            const tier = bridgeTier(b.bridgeScore)
            return (
              <GlassCard key={b.otherId} className="p-5">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <div className="flex items-center gap-4 sm:w-72">
                    <div
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-[13px] font-extrabold"
                      style={{ background: `${other.color}1f`, color: other.color, border: `1px solid ${other.color}55` }}
                    >
                      #{i + 1}
                    </div>
                    <div>
                      <div className="text-[15px] font-bold text-white">{other.name}</div>
                      <span
                        className="pill mt-1"
                        style={{ color: tier.color, background: `${tier.color}1a`, borderColor: `${tier.color}4d` }}
                      >
                        {tier.label} Bridge
                      </span>
                    </div>
                  </div>

                  <div className="grid flex-1 grid-cols-2 gap-3 sm:grid-cols-4">
                    <MiniStat label="Bridge Score" value={b.bridgeScore.toFixed(2)} strong />
                    <MiniStat label="Graph Diffusion" value={b.diffusion.toFixed(2)} />
                    <MiniStat label="Topic Similarity" value={b.topicSimilarity.toFixed(2)} />
                    <div>
                      <div className="kpi-label mb-1">Confidence</div>
                      <ConfidencePill level={b.confidence} />
                    </div>
                  </div>

                  <Link
                    to={`/audiencebridge/bridge-explorer?focus=${selectedId}&target=${other.id}`}
                    className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg border border-electric-500/30 bg-electric-500/10 px-4 py-2 text-[12.5px] font-semibold text-electric-300 transition hover:bg-electric-500/20"
                  >
                    View Evidence <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </GlassCard>
            )
          })}
        </div>
      </div>

      <GlassCard className="mt-8 overflow-hidden p-6" hover={false}>
        <div className="mb-3 flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-electric-500/25 to-violet-500/15 text-electric-300">
            <Sparkles className="h-[18px] w-[18px]" />
          </div>
          <SectionTitle>AI Research Insight</SectionTitle>
        </div>
        <p className="text-[14.5px] leading-relaxed text-slate-300">{insight}</p>
      </GlassCard>

      <ResearchDisclaimer className="mt-5">
        This represents a potential audience relationship signal and does not prove audience migration or guarantee
        channel growth.
      </ResearchDisclaimer>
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
      <div className={`mt-0.5 text-[15px] font-bold ${accent ? 'text-cyan-300' : 'text-white'}`}>{value}</div>
    </div>
  )
}

function MiniStat({ label, value, strong }) {
  return (
    <div>
      <div className="kpi-label mb-1">{label}</div>
      <div className={`text-[16px] font-extrabold ${strong ? 'text-electric-300' : 'text-slate-200'}`}>{value}</div>
    </div>
  )
}
