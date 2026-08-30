import { useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { Waypoints, Network, Layers, Users, ShieldCheck, Sparkles } from 'lucide-react'
import { PageHeader, GlassCard, ConfidencePill, ScoreRing, SectionTitle, ResearchDisclaimer } from '../components/ui'
import { CHANNELS, channelById, getBridge } from '../data/mockData'
import { scoreTier, tierDescription, connectivityLabel, explainBridge } from '../utils/scoring'

const EXPLAIN_ICONS = [Network, Layers, Waypoints, ShieldCheck]

export default function BridgeExplorer() {
  const [searchParams] = useSearchParams()
  const initialFocus = searchParams.get('focus') && channelById[searchParams.get('focus')] ? searchParams.get('focus') : 'dream-star'
  const initialTarget = searchParams.get('target') && channelById[searchParams.get('target')] ? searchParams.get('target') : 'etunes'

  const [focus, setFocus] = useState(initialFocus)
  const [target, setTarget] = useState(initialTarget)
  const [applied, setApplied] = useState({ focus: initialFocus, target: initialTarget })
  const [runKey, setRunKey] = useState(0)

  useEffect(() => {
    setFocus(initialFocus)
    setTarget(initialTarget)
    setApplied({ focus: initialFocus, target: initialTarget })
    setRunKey((k) => k + 1)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.get('focus'), searchParams.get('target')])

  const bridge = getBridge(applied.focus, applied.target)
  const focusChannel = channelById[applied.focus]
  const targetChannel = channelById[applied.target]
  const tier = bridge ? scoreTier(bridge.bridgeScore) : null

  const analyse = () => {
    setApplied({ focus, target })
    setRunKey((k) => k + 1)
  }

  const swap = () => {
    setFocus(target)
    setTarget(focus)
  }

  const sameChannel = focus === target

  return (
    <div>
      <PageHeader
        eyebrow="Primary Research Output"
        title="Audience Bridge Explorer"
        subtitle="Analyse diffusion-based cross-channel audience connectivity between any two channels in the portfolio."
      />

      <GlassCard className="p-6" hover={false}>
        <div className="grid grid-cols-1 items-end gap-4 sm:grid-cols-[1fr_auto_1fr_auto]">
          <Selector label="Focus Channel" value={focus} onChange={setFocus} exclude={null} />
          <div className="hidden justify-center pb-2.5 text-slate-600 sm:flex">
            <button
              type="button"
              onClick={swap}
              title="Swap channels"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/10 bg-white/[0.03] transition hover:border-electric-500/40 hover:text-electric-300"
            >
              ⇄
            </button>
          </div>
          <Selector label="Potential Bridge Channel" value={target} onChange={setTarget} exclude={null} />
          <button
            type="button"
            onClick={analyse}
            disabled={sameChannel}
            className="flex h-[42px] items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-electric-500 to-violet-500 px-5 text-[13.5px] font-bold text-navy-950 shadow-glow transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Sparkles className="h-4 w-4" />
            Analyse Audience Bridge
          </button>
        </div>
        {sameChannel && (
          <p className="mt-3 text-[12px] font-medium text-amber-300/90">Select two different channels to analyse a bridge.</p>
        )}
      </GlassCard>

      {bridge && !sameChannel && (
        <div key={runKey} className="animate-fade-in">
          <GlassCard className="mt-6 flex flex-col items-center gap-6 p-8 text-center lg:flex-row lg:text-left" hover={false}>
            <ScoreRing score={bridge.bridgeScore} />
            <div className="flex-1">
              <div className="flex flex-wrap items-center justify-center gap-2 lg:justify-start">
                <span
                  className="pill"
                  style={{ color: tier.color, background: `${tier.color}1a`, borderColor: `${tier.color}4d` }}
                >
                  {tier.label}
                </span>
                <ConfidencePill level={bridge.confidence} />
              </div>
              <h2 className="mt-3 text-[20px] font-extrabold text-white">
                {focusChannel.name} <span className="text-slate-500">↔</span> {targetChannel.name}
              </h2>
              <p className="mt-2 max-w-xl text-[14px] leading-relaxed text-slate-400">
                {tierDescription(bridge.bridgeScore)}
              </p>
            </div>
          </GlassCard>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
            <BreakdownCard
              icon={Network}
              label="Graph Diffusion Score"
              value={bridge.diffusion.toFixed(2)}
              desc="Strength of Personalized PageRank diffusion through the heterogeneous network."
            />
            <BreakdownCard
              icon={Layers}
              label="Topic Similarity"
              value={bridge.topicSimilarity.toFixed(2)}
              desc="Similarity between the channels' content and topic profiles."
            />
            <BreakdownCard
              icon={Users}
              label="Audience Connectivity"
              value={connectivityLabel(bridge.diffusion)}
              desc="Meaningful cross-channel commenter pathways were identified."
            />
            <BreakdownCard
              icon={ShieldCheck}
              label="Data Confidence"
              value={bridge.confidence}
              desc="Confidence based on available commenter evidence."
            />
          </div>

          <div className="mt-8">
            <SectionTitle className="mb-4">Why is this a {tier.short.toLowerCase()} bridge?</SectionTitle>
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {explainBridge(bridge, focusChannel, targetChannel).map((item, i) => {
                const Icon = EXPLAIN_ICONS[i % EXPLAIN_ICONS.length]
                return (
                  <GlassCard key={item.title} className="p-5">
                    <div className="mb-2 flex items-center gap-2.5">
                      <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-electric-500/10 text-electric-400">
                        <Icon className="h-4 w-4" />
                      </div>
                      <div className="text-[13.5px] font-bold text-white">{item.title}</div>
                    </div>
                    <p className="text-[13px] leading-relaxed text-slate-400">{item.body}</p>
                  </GlassCard>
                )
              })}
            </div>
          </div>

          <ResearchDisclaimer className="mt-6">
            This score represents a potential audience relationship signal derived from graph diffusion, topic
            similarity and available commenter evidence. It does not prove audience migration or guarantee channel
            growth.
          </ResearchDisclaimer>
        </div>
      )}
    </div>
  )
}

function Selector({ label, value, onChange }) {
  return (
    <div>
      <div className="kpi-label mb-1.5">{label}</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full rounded-xl border border-white/10 bg-navy-800/80 px-3.5 py-2.5 text-[13.5px] font-medium text-slate-200 outline-none transition focus:border-electric-500/50"
      >
        {CHANNELS.map((c) => (
          <option key={c.id} value={c.id}>
            {c.name}
          </option>
        ))}
      </select>
    </div>
  )
}

function BreakdownCard({ icon: Icon, label, value, desc }) {
  return (
    <GlassCard className="p-5">
      <div className="mb-3 flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-electric-500/20 to-violet-500/10 text-electric-300">
        <Icon className="h-[18px] w-[18px]" />
      </div>
      <div className="kpi-label">{label}</div>
      <div className="mt-1.5 text-[24px] font-extrabold text-white">{value}</div>
      <p className="mt-2 text-[12px] leading-relaxed text-slate-500">{desc}</p>
    </GlassCard>
  )
}
