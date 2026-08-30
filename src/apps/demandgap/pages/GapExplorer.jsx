import { useMemo, useState } from 'react'
import {
  ScatterChart,
  Scatter,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  ReferenceLine,
} from 'recharts'
import { ArrowUpDown, RotateCcw } from 'lucide-react'
import { PageHeader, GlassCard, SectionTitle, ConfidenceBadge } from '../components/ui'
import GapDetailModal from '../components/GapDetailModal'
import {
  CHANNELS,
  TOPIC_SIGNALS,
  channelById,
  topicById,
  quadrantLabel,
  MEAN_SHARE,
  PERIOD_OPTIONS,
  periodAdjustedEvidence,
} from '../data/mockData'

const QUADRANTS = [
  { id: 'Potential Opportunity', color: '#3feee0' },
  { id: 'Strong Existing Coverage', color: '#5ad4ff' },
  { id: 'Low Priority', color: '#7f8cab' },
  { id: 'Potential Oversupply', color: '#ff8a8a' },
]
const quadrantColor = (id) => QUADRANTS.find((q) => q.id === id)?.color ?? '#7f8cab'

export default function GapExplorer() {
  const [channelFilter, setChannelFilter] = useState('all')
  const [languageFilter, setLanguageFilter] = useState('all')
  const [intentFilter, setIntentFilter] = useState('all')
  const [period, setPeriod] = useState('all')
  const [minEvidence, setMinEvidence] = useState(0)
  const [sort, setSort] = useState({ key: 'gap', dir: 'desc' })
  const [selected, setSelected] = useState(null)

  const rows = useMemo(() => {
    return TOPIC_SIGNALS.filter((s) => channelFilter === 'all' || s.channelId === channelFilter)
      .filter((s) => languageFilter === 'all' || s.language === languageFilter)
      .filter((s) => intentFilter === 'all' || s.intent === intentFilter)
      .map((s) => {
        const adjusted = periodAdjustedEvidence(s.evidence, period)
        return { ...s, evidence: adjusted.evidence, confidence: adjusted.confidence, quadrant: quadrantLabel(s) }
      })
      .filter((s) => s.evidence >= minEvidence)
  }, [channelFilter, languageFilter, intentFilter, period, minEvidence])

  const sortedRows = useMemo(() => {
    const arr = [...rows]
    arr.sort((a, b) => (sort.dir === 'desc' ? b[sort.key] - a[sort.key] : a[sort.key] - b[sort.key]))
    return arr
  }, [rows, sort])

  const toggleSort = (key) =>
    setSort((s) => (s.key === key ? { key, dir: s.dir === 'desc' ? 'asc' : 'desc' } : { key, dir: 'desc' }))

  const resetFilters = () => {
    setChannelFilter('all')
    setLanguageFilter('all')
    setIntentFilter('all')
    setPeriod('all')
    setMinEvidence(0)
  }

  const maxEvidence = Math.max(...TOPIC_SIGNALS.map((s) => s.evidence))

  return (
    <div>
      <PageHeader
        eyebrow="Primary Research Output"
        title="Content Gap Explorer"
        subtitle="Find topics where audience demand exceeds channel content supply."
      />

      <GlassCard className="p-6" hover={false}>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
          <Field label="Channel">
            <Select value={channelFilter} onChange={setChannelFilter}>
              <option value="all">All Channels</option>
              {CHANNELS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </Select>
          </Field>
          <Field label="Language">
            <Select value={languageFilter} onChange={setLanguageFilter}>
              <option value="all">All Languages</option>
              <option value="Sinhala">Sinhala</option>
              <option value="English">English</option>
              <option value="Tanglish">Tanglish / Code-mixed</option>
            </Select>
          </Field>
          <Field label="Intent">
            <Select value={intentFilter} onChange={setIntentFilter}>
              <option value="all">All Demand Intents</option>
              <option value="Content Request">Content Request</option>
              <option value="Question">Question</option>
            </Select>
          </Field>
          <Field label="Time Period">
            <Select value={period} onChange={setPeriod}>
              {PERIOD_OPTIONS.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.label}
                </option>
              ))}
            </Select>
          </Field>
          <Field label={`Minimum Evidence (${minEvidence})`}>
            <input
              type="range"
              min={0}
              max={maxEvidence}
              step={10}
              value={minEvidence}
              onChange={(e) => setMinEvidence(parseInt(e.target.value, 10))}
              className="mt-2.5 w-full accent-violet-500"
            />
          </Field>
        </div>
        <button
          type="button"
          onClick={resetFilters}
          className="mt-4 flex items-center gap-1.5 text-[12px] font-semibold text-slate-500 transition hover:text-violet-300"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset filters
        </button>
      </GlassCard>

      <GlassCard className="mt-6 p-6" hover={false}>
        <SectionTitle className="mb-1">Demand–Supply Gap Matrix</SectionTitle>
        <p className="mb-4 mt-1 text-[12.5px] text-slate-500">
          Point size reflects evidence volume. Dashed lines mark the portfolio-average share ({MEAN_SHARE.toFixed(1)}%) —
          the quadrant boundary between "high" and "low".
        </p>
        <ResponsiveContainer width="100%" height={380}>
          <ScatterChart margin={{ top: 10, right: 20, bottom: 10, left: 0 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
            <XAxis type="number" dataKey="supply" name="Content Supply" unit="%" tick={{ fill: '#7f8cab', fontSize: 11 }} label={{ value: 'Content Supply →', position: 'insideBottom', offset: -5, fill: '#7f8cab', fontSize: 11 }} />
            <YAxis type="number" dataKey="demand" name="Audience Demand" unit="%" tick={{ fill: '#7f8cab', fontSize: 11 }} label={{ value: 'Audience Demand →', angle: -90, position: 'insideLeft', fill: '#7f8cab', fontSize: 11 }} />
            <ZAxis type="number" dataKey="evidence" range={[60, 500]} />
            <ReferenceLine x={MEAN_SHARE} stroke="rgba(255,255,255,0.2)" strokeDasharray="4 4" />
            <ReferenceLine y={MEAN_SHARE} stroke="rgba(255,255,255,0.2)" strokeDasharray="4 4" />
            <Tooltip
              cursor={{ strokeDasharray: '3 3' }}
              contentStyle={{ background: '#0e1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }}
              content={<GapTooltip />}
            />
            {QUADRANTS.map((q) => (
              <Scatter
                key={q.id}
                name={q.id}
                data={sortedRows.filter((r) => r.quadrant === q.id)}
                fill={q.color}
                fillOpacity={0.75}
                onClick={(d) => setSelected(d)}
                cursor="pointer"
              />
            ))}
          </ScatterChart>
        </ResponsiveContainer>
        <div className="mt-3 flex flex-wrap gap-4">
          {QUADRANTS.map((q) => (
            <div key={q.id} className="flex items-center gap-2 text-[11.5px] text-slate-400">
              <span className="h-2.5 w-2.5 rounded-full" style={{ background: q.color }} />
              {q.id}
            </div>
          ))}
        </div>
      </GlassCard>

      <GlassCard className="mt-6 overflow-hidden p-6" hover={false}>
        <SectionTitle className="mb-4">Ranked Content Gaps</SectionTitle>
        <div className="overflow-x-auto">
          <table className="w-full min-w-[880px] border-collapse text-left text-[13px]">
            <thead>
              <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
                <Th>Rank</Th>
                <Th>Channel</Th>
                <Th>Topic</Th>
                <SortTh label="Demand" sortKey="demand" sort={sort} onSort={toggleSort} />
                <SortTh label="Supply" sortKey="supply" sort={sort} onSort={toggleSort} />
                <SortTh label="Gap" sortKey="gap" sort={sort} onSort={toggleSort} />
                <SortTh label="Jensen-Shannon" sortKey="js" sort={sort} onSort={toggleSort} />
                <SortTh label="Wasserstein" sortKey="wasserstein" sort={sort} onSort={toggleSort} />
                <SortTh label="Evidence" sortKey="evidence" sort={sort} onSort={toggleSort} />
                <Th>Confidence</Th>
              </tr>
            </thead>
            <tbody>
              {sortedRows.map((s, i) => (
                <tr
                  key={`${s.channelId}-${s.topicId}`}
                  onClick={() => setSelected(s)}
                  className="cursor-pointer border-b divider transition hover:bg-white/[0.03]"
                >
                  <td className="py-3 pr-4 font-mono text-slate-500">{i + 1}</td>
                  <td className="py-3 pr-4 font-semibold text-white">{channelById[s.channelId].name}</td>
                  <td className="py-3 pr-4 text-slate-200">{topicById[s.topicId].name}</td>
                  <td className="py-3 pr-4 text-slate-300">{s.demand.toFixed(1)}%</td>
                  <td className="py-3 pr-4 text-slate-300">{s.supply.toFixed(1)}%</td>
                  <td className={`py-3 pr-4 font-bold ${s.gap >= 0 ? 'text-violet-300' : 'text-red-300'}`}>
                    {s.gap >= 0 ? '+' : ''}
                    {s.gap.toFixed(1)}%
                  </td>
                  <td className="py-3 pr-4 text-slate-300">{s.js.toFixed(2)}</td>
                  <td className="py-3 pr-4 text-slate-300">{s.wasserstein.toFixed(2)}</td>
                  <td className="py-3 pr-4 text-slate-300">{s.evidence.toLocaleString()}</td>
                  <td className="py-3 pr-4">
                    <ConfidenceBadge level={s.confidence} />
                  </td>
                </tr>
              ))}
              {sortedRows.length === 0 && (
                <tr>
                  <td colSpan={10} className="py-8 text-center text-slate-500">
                    No gaps match the current filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </GlassCard>

      <GapDetailModal signal={selected} open={!!selected} onClose={() => setSelected(null)} />
    </div>
  )
}

function Field({ label, children }) {
  return (
    <label className="block">
      <span className="kpi-label mb-1.5 block">{label}</span>
      {children}
    </label>
  )
}

function Select({ value, onChange, children }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-white/10 bg-navy-800/80 px-3.5 py-2.5 text-[13px] font-medium text-slate-200 outline-none transition focus:border-violet-500/50"
    >
      {children}
    </select>
  )
}

function Th({ children }) {
  return <th className="py-2.5 pr-4 font-semibold">{children}</th>
}

function SortTh({ label, sortKey, sort, onSort }) {
  const active = sort.key === sortKey
  return (
    <th className="py-2.5 pr-4 font-semibold">
      <button
        type="button"
        onClick={() => onSort(sortKey)}
        className={`flex items-center gap-1 transition ${active ? 'text-violet-300' : 'hover:text-slate-300'}`}
      >
        {label}
        <ArrowUpDown className="h-3 w-3" />
      </button>
    </th>
  )
}

function GapTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const s = payload[0].payload
  return (
    <div className="glass rounded-xl p-3 text-[12px] shadow-glow-violet">
      <div className="mb-1.5 font-bold text-white">
        {topicById[s.topicId].name} · {channelById[s.channelId].name}
      </div>
      <div className="text-slate-400">
        Demand <b className="text-slate-200">{s.demand.toFixed(1)}%</b> · Supply{' '}
        <b className="text-slate-200">{s.supply.toFixed(1)}%</b>
      </div>
      <div className="text-slate-400">
        Gap <b style={{ color: quadrantColor(s.quadrant) }}>{s.gap >= 0 ? '+' : ''}{s.gap.toFixed(1)}%</b> · {s.quadrant}
      </div>
    </div>
  )
}
