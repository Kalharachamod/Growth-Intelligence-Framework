import { useMemo, useState } from 'react'
import { ArrowUpDown } from 'lucide-react'
import { PageHeader, GlassCard, SectionTitle, ConfidenceBadge, OpportunityBadge } from '../components/ui'
import { FilterPanel, Field, Select, RangeField } from '../components/widgets'
import OpportunityDetailModal from '../components/OpportunityDetailModal'
import {
  OPPORTUNITIES, CHANNELS, TOPICS, FORMATS, channelById, rankScore,
} from '../data/mockData'

const PERIODS = [
  { id: 'all', label: 'All evidence', mult: 1 },
  { id: '6m', label: 'Last 6 months', mult: 0.62 },
  { id: '3m', label: 'Last 3 months', mult: 0.34 },
]
const THRESHOLDS = [
  { id: 'all', label: 'All opportunities' },
  { id: 'Medium', label: 'Medium & above' },
  { id: 'High', label: 'High only' },
]
const rank = { High: 3, Medium: 2, Low: 1 }

export default function GrowthOpportunities() {
  const [channel, setChannel] = useState('all')
  const [topic, setTopic] = useState('all')
  const [format, setFormat] = useState('all')
  const [period, setPeriod] = useState('all')
  const [minEvidence, setMinEvidence] = useState(0)
  const [threshold, setThreshold] = useState('all')
  const [sort, setSort] = useState({ key: 'rank', dir: 'desc' })
  const [selected, setSelected] = useState(null)

  const periodMult = PERIODS.find((p) => p.id === period)?.mult ?? 1
  const maxEvidence = Math.max(...OPPORTUNITIES.map((o) => o.evidence))

  const rows = useMemo(() => {
    return OPPORTUNITIES.filter((o) => channel === 'all' || o.channelId === channel)
      .filter((o) => topic === 'all' || o.topic === topic)
      .filter((o) => format === 'all' || o.format === format)
      .map((o) => ({ ...o, evidence: Math.max(1, Math.round(o.evidence * periodMult)) }))
      .filter((o) => o.evidence >= minEvidence)
      .filter((o) => threshold === 'all' || rank[o.opportunity] >= rank[threshold])
      .map((o) => ({ ...o, confidence: o.evidence >= 45 ? 'High' : o.evidence >= 20 ? 'Medium' : 'Low', _rank: rankScore(o) }))
  }, [channel, topic, format, periodMult, minEvidence, threshold])

  const sortedRows = useMemo(() => {
    const key = sort.key === 'rank' ? '_rank' : sort.key
    return [...rows].sort((a, b) => (sort.dir === 'desc' ? b[key] - a[key] : a[key] - b[key]))
  }, [rows, sort])

  const toggleSort = (key) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === 'desc' ? 'asc' : 'desc' } : { key, dir: 'desc' }))

  const reset = () => {
    setChannel('all'); setTopic('all'); setFormat('all'); setPeriod('all'); setMinEvidence(0); setThreshold('all')
  }

  const counts = {
    High: sortedRows.filter((o) => o.opportunity === 'High').length,
    Medium: sortedRows.filter((o) => o.opportunity === 'Medium').length,
    Low: sortedRows.filter((o) => o.opportunity === 'Low').length,
  }

  return (
    <div>
      <PageHeader
        eyebrow="Primary Research Output"
        title="Growth Opportunity Explorer"
        subtitle="Identify content patterns with above-baseline predicted performance."
      />

      <FilterPanel onReset={reset}>
        <Field label="Channel">
          <Select value={channel} onChange={setChannel}>
            <option value="all">All channels</option>
            {CHANNELS.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </Select>
        </Field>
        <Field label="Topic">
          <Select value={topic} onChange={setTopic}>
            <option value="all">All topics</option>
            {TOPICS.map((t) => <option key={t} value={t}>{t}</option>)}
          </Select>
        </Field>
        <Field label="Format">
          <Select value={format} onChange={setFormat}>
            <option value="all">All formats</option>
            {FORMATS.map((f) => <option key={f} value={f}>{f}</option>)}
          </Select>
        </Field>
        <Field label="Time Period">
          <Select value={period} onChange={setPeriod}>
            {PERIODS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </Select>
        </Field>
        <RangeField label="Minimum Evidence" value={minEvidence} min={0} max={maxEvidence} step={2} onChange={setMinEvidence} />
        <Field label="Opportunity Threshold">
          <Select value={threshold} onChange={setThreshold}>
            {THRESHOLDS.map((t) => <option key={t.id} value={t.id}>{t.label}</option>)}
          </Select>
        </Field>
      </FilterPanel>

      <div className="mt-4 flex flex-wrap gap-2.5">
        <OpportunityBadge level="High" /> <span className="text-[12px] text-slate-500 self-center">{counts.High}</span>
        <OpportunityBadge level="Medium" /> <span className="text-[12px] text-slate-500 self-center">{counts.Medium}</span>
        <OpportunityBadge level="Low" /> <span className="text-[12px] text-slate-500 self-center">{counts.Low}</span>
      </div>

      <GlassCard className="mt-4 p-6" hover={false}>
        <SectionTitle className="mb-4">Ranked Opportunities ({sortedRows.length})</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1000px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
                <Th>Channel</Th>
                <Th>Topic</Th>
                <Th>Format</Th>
                <Th>Upload Pattern</Th>
                <Th>Historical Baseline</Th>
                <SortTh label="Relative Score" k="relativeScore" sort={sort} onSort={toggleSort} />
                <SortTh label="Probability" k="probability" sort={sort} onSort={toggleSort} />
                <SortTh label="Evidence" k="evidence" sort={sort} onSort={toggleSort} />
                <Th>Confidence</Th>
                <Th>Opportunity</Th>
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((o) => (
                <tr key={o.id} onClick={() => setSelected(o)} className="cursor-pointer border-b divider transition hover:bg-white/[0.03]">
                  <td className="py-3 pr-4 font-semibold text-white">{channelById[o.channelId].name}</td>
                  <td className="py-3 pr-4 text-slate-200">{o.topic}</td>
                  <td className="py-3 pr-4 text-slate-400">{o.format}</td>
                  <td className="py-3 pr-4 text-slate-400">{o.uploadPattern}</td>
                  <td className="py-3 pr-4 font-mono text-slate-300">{o.baseline.toLocaleString()}</td>
                  <td className={`py-3 pr-4 font-bold ${o.relativeScore >= 1 ? 'text-cyan-300' : 'text-red-300'}`}>{o.relativeScore.toFixed(2)}×</td>
                  <td className="py-3 pr-4 text-slate-300">{o.probability.toFixed(2)}</td>
                  <td className="py-3 pr-4 font-mono text-slate-400">{o.evidence}</td>
                  <td className="py-3 pr-4"><ConfidenceBadge level={o.confidence} /></td>
                  <td className="py-3 pr-4"><OpportunityBadge level={o.opportunity} /></td>
                </tr>
              ))}
              {sortedRows.length === 0 && (
                <tr><td colSpan={10} className="py-8 text-center text-slate-500">No opportunities match the current filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-slate-600">Click any row to open its channel-relative detail panel with SHAP evidence.</p>
      </GlassCard>

      <OpportunityDetailModal opportunity={selected} open={!!selected} onClose={() => setSelected(null)} />
    </div>
  )
}

function Th({ children }) {
  return <th className="py-2.5 pr-4 font-semibold">{children}</th>
}
function SortTh({ label, k, sort, onSort }) {
  const active = sort.key === k
  return (
    <th className="py-2.5 pr-4 font-semibold">
      <button type="button" onClick={() => onSort(k)} className={`flex items-center gap-1 transition ${active ? 'text-cyan-300' : 'hover:text-slate-300'}`}>
        {label}<ArrowUpDown className="h-3 w-3" />
      </button>
    </th>
  )
}
