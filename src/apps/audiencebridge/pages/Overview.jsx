import { Link } from 'react-router-dom'
import { Network, Share2, TrendingUp, ShieldCheck, ArrowRight } from 'lucide-react'
import { GlassCard, KpiCard, PageHeader, ConfidencePill, SectionTitle } from '../components/ui'
import ChannelBridgeGraph from '../components/graph/ChannelBridgeGraph'
import { CHANNELS, OVERVIEW_TOP_BRIDGES, KPI_SUMMARY, PIPELINE_STEPS, channelById } from '../data/mockData'
import { FlowNode, FlowArrow } from '../components/FlowDiagram'

export default function Overview() {
  return (
    <div>
      <PageHeader
        title="AudienceBridge AI"
        subtitle="Discover potential audience bridges across your media portfolio using heterogeneous graph analysis and diffusion-based scoring."
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          icon={Network}
          label="Channels Analysed"
          value={KPI_SUMMARY.channelsAnalysed}
          note={KPI_SUMMARY.channelsAnalysedNote}
          accent="electric"
          delay={0}
        />
        <KpiCard
          icon={Share2}
          label="Graph Nodes"
          value={KPI_SUMMARY.graphNodes}
          note={KPI_SUMMARY.graphNodesNote}
          accent="cyan"
          delay={60}
        />
        <KpiCard
          icon={TrendingUp}
          label="Strongest Audience Bridge"
          value={KPI_SUMMARY.strongestBridge.pair}
          note={`Score: ${KPI_SUMMARY.strongestBridge.score.toFixed(2)}`}
          accent="violet"
          delay={120}
        />
        <KpiCard
          icon={ShieldCheck}
          label="Data Confidence"
          value={KPI_SUMMARY.dataConfidence}
          note={KPI_SUMMARY.dataConfidenceNote}
          accent="amber"
          delay={180}
        />
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[1.55fr_1fr]">
        <GlassCard className="p-6" hover={false}>
          <div className="mb-1 flex items-center justify-between">
            <SectionTitle>Audience Network Preview</SectionTitle>
            <Link
              to="/audiencebridge/network"
              className="inline-flex items-center gap-1 text-[12px] font-semibold text-electric-400 transition hover:text-electric-300"
            >
              Full Network <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
          <p className="mb-4 text-[12.5px] text-slate-500">
            Node size reflects relative channel scale. Connection thickness reflects Audience Bridge strength — hover a
            connection for its full score breakdown.
          </p>
          <ChannelBridgeGraph />
        </GlassCard>

        <GlassCard className="flex flex-col p-6" hover={false}>
          <SectionTitle className="mb-4">Research Workflow</SectionTitle>
          <div className="flex-1 space-y-0">
            {PIPELINE_STEPS.map((step, i) => (
              <div key={step.title}>
                <FlowNode title={step.title} detail={step.detail} compact accent={i === PIPELINE_STEPS.length - 1 ? 'violet' : 'electric'} />
                {i < PIPELINE_STEPS.length - 1 && <FlowArrow direction="down" />}
              </div>
            ))}
          </div>
        </GlassCard>
      </div>

      <GlassCard className="mt-6 p-6" hover={false}>
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <SectionTitle>Top Audience Bridges</SectionTitle>
          <Link
            to="/audiencebridge/bridge-explorer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-electric-500/30 bg-electric-500/10 px-3.5 py-1.5 text-[12.5px] font-semibold text-electric-300 transition hover:bg-electric-500/20"
          >
            Explore All Bridges <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[640px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
                <th className="py-2.5 pr-4 font-semibold">Rank</th>
                <th className="py-2.5 pr-4 font-semibold">Channel Pair</th>
                <th className="py-2.5 pr-4 font-semibold">Bridge Score</th>
                <th className="py-2.5 pr-4 font-semibold">Diffusion</th>
                <th className="py-2.5 pr-4 font-semibold">Topic Similarity</th>
                <th className="py-2.5 pr-4 font-semibold">Confidence</th>
              </tr>
            </thead>
            <tbody>
              {OVERVIEW_TOP_BRIDGES.map((b, i) => (
                <tr key={`${b.source}-${b.target}`} className="border-b divider transition hover:bg-white/[0.03]">
                  <td className="py-3 pr-4 font-mono text-slate-500">{i + 1}</td>
                  <td className="py-3 pr-4 font-semibold text-white">
                    {channelById[b.source].name} <span className="text-slate-500">→</span> {channelById[b.target].name}
                  </td>
                  <td className="py-3 pr-4 font-bold text-electric-300">{b.bridgeScore.toFixed(2)}</td>
                  <td className="py-3 pr-4 text-slate-300">{b.diffusion.toFixed(2)}</td>
                  <td className="py-3 pr-4 text-slate-300">{b.topicSimilarity.toFixed(2)}</td>
                  <td className="py-3 pr-4">
                    <ConfidencePill level={b.confidence} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-6">
        {CHANNELS.map((c) => (
          <GlassCard key={c.id} className="flex flex-col items-center gap-1.5 px-3 py-4 text-center">
            <span className="h-2.5 w-2.5 rounded-full" style={{ background: c.color, boxShadow: `0 0 10px ${c.color}` }} />
            <div className="text-[12.5px] font-bold text-white">{c.name}</div>
            <div className="text-[10.5px] text-slate-500">{c.subscribersLabel} subs</div>
          </GlassCard>
        ))}
      </div>
    </div>
  )
}
