import { useMemo, useState } from 'react'
import { ArrowUpDown } from 'lucide-react'
import { PageHeader, GlassCard, SectionTitle, ConfidenceBadge, StatusBadge } from '../components/ui'
import { FilterPanel, Field, Select, RangeField } from '../components/widgets'
import TopicDetailModal from '../components/TopicDetailModal'
import {
  TOPIC_SIGNALS, CHANNELS, TOPIC_TYPES, channelById, rankScore, STATUS,
} from '../data/mockData'

const PERIODS = [
  { id: 'all', label: 'All evidence', mult: 1 },
  { id: '6m', label: 'Last 6 periods', mult: 0.6 },
  { id: '3m', label: 'Last 3 periods', mult: 0.32 },
]
const MOMENTUM_THRESHOLDS = [
  { id: '0', label: 'Any momentum' },
  { id: '0.45', label: 'Momentum ≥ 0.45' },
  { id: '0.7', label: 'Momentum ≥ 0.70' },
]
const CONFIDENCES = ['all', 'High', 'Medium', 'Low']

export default function EmergingTopics() {
  const [channel, setChannel] = useState('all')
  const [topic, setTopic] = useState('all')
  const [period, setPeriod] = useState('all')
  const [minEvidence, setMinEvidence] = useState(0)
  const [momentumMin, setMomentumMin] = useState('0')
  const [confidence, setConfidence] = useState('all')
  const [sort, setSort] = useState({ key: 'rank', dir: 'desc' })
  const [selected, setSelected] = useState(null)

  const periodMult = PERIODS.find((p) => p.id === period)?.mult ?? 1
  const maxEvidence = Math.max(...TOPIC_SIGNALS.map((s) => s.evidence))

  const rows = useMemo(() => {
    return TOPIC_SIGNALS.filter((s) => channel === 'all' || s.channelId === channel)
      .filter((s) => topic === 'all' || s.topicId === topic)
      .map((s) => ({ ...s, evidence: Math.max(1, Math.round(s.evidence * periodMult)) }))
      .filter((s) => s.evidence >= minEvidence)
      .filter((s) => s.momentumScore >= parseFloat(momentumMin))
      .filter((s) => confidence === 'all' || s.confidence === confidence)
      .map((s) => ({ ...s, _rank: rankScore(s) }))
  }, [channel, topic, periodMult, minEvidence, momentumMin, confidence])

  const sortedRows = useMemo(() => {
    const key = sort.key === 'rank' ? '_rank' : sort.key
    return [...rows].sort((a, b) => (sort.dir === 'desc' ? b[key] - a[key] : a[key] - b[key]))
  }, [rows, sort])

  const toggleSort = (key) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === 'desc' ? 'asc' : 'desc' } : { key, dir: 'desc' }))

  const reset = () => {
    setChannel('all'); setTopic('all'); setPeriod('all'); setMinEvidence(0); setMomentumMin('0'); setConfidence('all')
  }

  const counts = {
    [STATUS.EMERGING]: sortedRows.filter((s) => s.status === STATUS.EMERGING).length,
    [STATUS.STABLE]: sortedRows.filter((s) => s.status === STATUS.STABLE).length,
    [STATUS.DECLINING]: sortedRows.filter((s) => s.status === STATUS.DECLINING).length,
    [STATUS.INSUFFICIENT]: sortedRows.filter((s) => s.status === STATUS.INSUFFICIENT).length,
  }

  return (
    <div>
      <PageHeader
        eyebrow="Primary Research Output"
        title="Emerging Topic Explorer"
        subtitle="Find topics showing evidence of genuine temporal change — not just a large percentage move."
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
            {TOPIC_TYPES.map((t) => <option key={t.id} value={t.id}>{t.name}</option>)}
          </Select>
        </Field>
        <Field label="Time Period">
          <Select value={period} onChange={setPeriod}>
            {PERIODS.map((p) => <option key={p.id} value={p.id}>{p.label}</option>)}
          </Select>
        </Field>
        <RangeField label="Minimum Evidence" value={minEvidence} min={0} max={maxEvidence} step={2} onChange={setMinEvidence} />
        <Field label="Momentum Threshold">
          <Select value={momentumMin} onChange={setMomentumMin}>
            {MOMENTUM_THRESHOLDS.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
          </Select>
        </Field>
        <Field label="Confidence">
          <Select value={confidence} onChange={setConfidence}>
            {CONFIDENCES.map((c) => <option key={c} value={c}>{c === 'all' ? 'All confidence levels' : `${c} confidence`}</option>)}
          </Select>
        </Field>
      </FilterPanel>

      <div className="mt-4 flex flex-wrap gap-2.5">
        {Object.entries(counts).map(([status, n]) => (
          <span key={status} className="flex items-center gap-1.5">
            <StatusBadge status={status} /><span className="self-center text-[12px] text-slate-500">{n}</span>
          </span>
        ))}
      </div>

      <GlassCard className="mt-4 p-6" hover={false}>
        <SectionTitle className="mb-4">Topic Signals ({sortedRows.length})</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[1020px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
                <Th>Topic</Th>
                <Th>Channel</Th>
                <SortTh label="Current Prevalence" k="currentPrevalence" sort={sort} onSort={toggleSort} />
                <SortTh label="Historical Baseline" k="historicalBaseline" sort={sort} onSort={toggleSort} />
                <SortTh label="Momentum" k="momentumScore" sort={sort} onSort={toggleSort} />
                <SortTh label="P(changepoint)" k="changepointProb" sort={sort} onSort={toggleSort} />
                <SortTh label="Evidence" k="evidence" sort={sort} onSort={toggleSort} />
                <Th>Confidence</Th>
                <Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((s) => (
                <tr key={s.id} onClick={() => setSelected(s)} className="cursor-pointer border-b divider transition hover:bg-white/[0.03]">
                  <td className="py-3 pr-4 font-semibold text-white">{s.topicIcon} {s.topicName}</td>
                  <td className="py-3 pr-4 text-slate-300">{channelById[s.channelId].name}</td>
                  <td className="py-3 pr-4 font-bold text-amber-300">{s.currentPrevalence.toFixed(1)}%</td>
                  <td className="py-3 pr-4 text-slate-400">{s.historicalBaseline.toFixed(1)}%</td>
                  <td className="py-3 pr-4 text-slate-300">{s.momentumScore.toFixed(2)}</td>
                  <td className="py-3 pr-4 text-slate-300">{s.changepointProb.toFixed(2)}</td>
                  <td className="py-3 pr-4 font-mono text-slate-400">{s.evidence}</td>
                  <td className="py-3 pr-4"><ConfidenceBadge level={s.confidence} /></td>
                  <td className="py-3 pr-4"><StatusBadge status={s.status} /></td>
                </tr>
              ))}
              {sortedRows.length === 0 && (
                <tr><td colSpan={9} className="py-8 text-center text-slate-500">No topic signals match the current filters.</td></tr>
              )}
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-[11px] text-slate-600">Click any row to open its full temporal analysis with the detected changepoint.</p>
      </GlassCard>

      <TopicDetailModal signal={selected} open={!!selected} onClose={() => setSelected(null)} />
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
      <button type="button" onClick={() => onSort(k)} className={`flex items-center gap-1 transition ${active ? 'text-amber-300' : 'hover:text-slate-300'}`}>
        {label}<ArrowUpDown className="h-3 w-3" />
      </button>
    </th>
  )
}
