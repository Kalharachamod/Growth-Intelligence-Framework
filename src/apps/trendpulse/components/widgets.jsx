// Reusable data-display widgets for TrendPulse AI:
// ChannelSelector, FilterPanel, DataTable, MomentumCard, TopicCard,
// MethodologyStep.
import { useEffect, useRef, useState } from 'react'
import { ChevronDown, RotateCcw, ArrowRight, HelpCircle } from 'lucide-react'
import { GlassCard, SectionTitle, StatusBadge, ConfidenceBadge } from './ui'
import { channelById } from '../data/mockData'

// --- ChannelSelector --------------------------------------------------
export function ChannelSelector({ channels, value, onChange, label = 'Channel' }) {
  const [open, setOpen] = useState(false)
  const ref = useRef(null)
  const selected = channelById[value]

  useEffect(() => {
    const onDoc = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  return (
    <div ref={ref} className="relative">
      {label && <span className="kpi-label mb-1.5 block">{label}</span>}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="flex w-full min-w-[220px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-navy-800/80 px-3.5 py-2.5 text-[13.5px] font-semibold text-slate-200 outline-none transition hover:border-amber-400/40 focus:border-amber-400/50"
      >
        <span className="flex items-center gap-2.5">
          <span className="h-2.5 w-2.5 rounded-full" style={{ background: selected?.color, boxShadow: `0 0 8px ${selected?.color}` }} />
          {selected?.name ?? 'Select channel'}
        </span>
        <ChevronDown className={`h-4 w-4 shrink-0 text-slate-500 transition ${open ? 'rotate-180' : ''}`} />
      </button>

      {open && (
        <div className="absolute z-30 mt-2 max-h-[320px] w-full overflow-y-auto rounded-xl border border-white/10 bg-navy-850 p-1.5 shadow-glow no-scrollbar">
          {channels.map((c) => (
            <button
              key={c.id}
              type="button"
              onClick={() => {
                onChange(c.id)
                setOpen(false)
              }}
              className={`flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2 text-left text-[13px] transition ${
                c.id === value ? 'bg-amber-400/10 text-white' : 'text-slate-300 hover:bg-white/[0.04]'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <span className="h-2 w-2 rounded-full" style={{ background: c.color }} />
                {c.name}
              </span>
              <span className="text-[10.5px] uppercase tracking-wide text-slate-500">{c.tier}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  )
}

// --- FilterPanel ----------------------------------------------------
export function FilterPanel({ children, onReset }) {
  return (
    <GlassCard className="p-6" hover={false}>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-6">{children}</div>
      {onReset && (
        <button
          type="button"
          onClick={onReset}
          className="mt-4 flex items-center gap-1.5 text-[12px] font-semibold text-slate-500 transition hover:text-amber-300"
        >
          <RotateCcw className="h-3.5 w-3.5" /> Reset filters
        </button>
      )}
    </GlassCard>
  )
}

export function Field({ label, children }) {
  return (
    <label className="block">
      <span className="kpi-label mb-1.5 block">{label}</span>
      {children}
    </label>
  )
}

export function Select({ value, onChange, children }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="w-full rounded-xl border border-white/10 bg-navy-800/80 px-3.5 py-2.5 text-[13px] font-medium text-slate-200 outline-none transition focus:border-amber-400/50"
    >
      {children}
    </select>
  )
}

export function RangeField({ label, value, min, max, step = 1, onChange }) {
  return (
    <Field label={`${label} (${value})`}>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        className="mt-2.5 w-full accent-amber-500"
      />
    </Field>
  )
}

// --- DataTable ------------------------------------------------------
export function DataTable({ columns, rows, getRowKey, onRowClick, minWidth = 760, empty = 'No rows match the current filters.' }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full border-collapse text-left text-[13px]" style={{ minWidth }}>
        <thead>
          <tr className="border-b divider text-[11px] uppercase tracking-wider text-slate-500">
            {columns.map((c) => (
              <th key={c.key} className={`py-2.5 pr-4 font-semibold ${c.align === 'right' ? 'text-right' : ''}`}>{c.label}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, i) => (
            <tr
              key={getRowKey ? getRowKey(row) : i}
              onClick={onRowClick ? () => onRowClick(row) : undefined}
              className={`border-b divider transition hover:bg-white/[0.03] ${onRowClick ? 'cursor-pointer' : ''}`}
            >
              {columns.map((c) => (
                <td key={c.key} className={`py-3 pr-4 ${c.className ?? 'text-slate-300'} ${c.align === 'right' ? 'text-right' : ''}`}>
                  {c.render ? c.render(row, i) : row[c.key]}
                </td>
              ))}
            </tr>
          ))}
          {rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="py-8 text-center text-slate-500">{empty}</td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  )
}

// --- MomentumCard -------------------------------------------------
// Compact ranked-opportunity card (used on Overview / Emerging Topics grid).
export function MomentumCard({ signal, rank, onClick }) {
  const ch = channelById[signal.channelId]
  return (
    <GlassCard as="button" onClick={onClick} className="w-full p-5 text-left">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          {rank != null && (
            <div
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl text-[13px] font-extrabold"
              style={{ background: `${signal.topicColor}1f`, color: signal.topicColor, border: `1px solid ${signal.topicColor}55` }}
            >
              {rank}
            </div>
          )}
          <div>
            <div className="text-[14px] font-bold text-white">
              {signal.topicIcon} {signal.topicName}
            </div>
            <div className="text-[11.5px] text-slate-500">{ch.name}</div>
          </div>
        </div>
        <StatusBadge status={signal.status} />
      </div>

      <div className="mt-4 grid grid-cols-3 gap-3">
        <Mini label="Momentum" value={signal.momentumScore.toFixed(2)} accent />
        <Mini label="P(changepoint)" value={signal.changepointProb.toFixed(2)} />
        <Mini label="Change date" value={signal.changeDate ?? '—'} />
      </div>

      <div className="mt-3 flex items-center justify-between">
        <ConfidenceBadge level={signal.confidence} />
        <span className="inline-flex items-center gap-1 text-[11.5px] font-semibold text-amber-300">
          Open detail <ArrowRight className="h-3 w-3" />
        </span>
      </div>
    </GlassCard>
  )
}

// --- TopicCard ---------------------------------------------------
export function TopicCard({ card, selected, onClick }) {
  const emerging = card.displayStatus === 'EMERGING'
  return (
    <GlassCard
      as="button"
      onClick={onClick}
      className={`w-full p-5 text-left transition ${selected ? 'ring-1 ring-amber-400/50' : ''}`}
    >
      <div className="flex items-start justify-between">
        <div className="text-[15px] font-bold text-white">
          {card.icon} {card.topicName}
        </div>
        <span
          className={`pill ${
            emerging
              ? 'text-amber-300 border-amber-400/40 bg-amber-400/10'
              : card.displayStatus === 'DECLINING'
                ? 'text-red-300 border-red-400/35 bg-red-400/10'
                : 'text-slate-300 border-white/12 bg-white/[0.04]'
          }`}
        >
          {card.displayStatus}
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3">
        <Mini label="Current prevalence" value={`${card.current.toFixed(1)}%`} accent={emerging} />
        <Mini label="Historical prevalence" value={`${card.historical.toFixed(1)}%`} />
        <Mini label="Momentum" value={card.momentumLabel} />
        <Mini label="P(changepoint)" value={card.changepointProb.toFixed(2)} />
      </div>

      <div className="mt-3 text-[11px] text-slate-500">
        Strongest on <span className="font-semibold text-slate-300">{channelById[card.strongestChannelId].name}</span> ·{' '}
        {card.emergingCount} emerging / {card.channelsTracked} tracked
      </div>
    </GlassCard>
  )
}

// --- MethodologyStep -------------------------------------------
export function MethodologyStep({ index, total, step, icon: Icon, isLast, FlowNode, FlowArrow }) {
  return (
    <GlassCard className="p-6" hover={false}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex shrink-0 items-center gap-4 sm:w-56">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/30 bg-amber-400/10 font-mono text-[13px] font-extrabold text-amber-300">
            {String(index + 1).padStart(2, '0')}
          </div>
          <div>
            <div className="flex items-center gap-2 text-[14px] font-bold text-white">
              {Icon && <Icon className="h-4 w-4 text-amber-400" />}
              {step.title}
            </div>
            <div className="text-[11px] uppercase tracking-wide text-slate-500">
              Stage {index + 1} of {total}
            </div>
          </div>
        </div>

        <div className="flex flex-1 flex-wrap items-center gap-2 sm:justify-center">
          {step.items.map((item, j) => (
            <div key={item.title} className="flex items-center gap-2">
              <FlowNode title={item.title} compact accent={item.accent ?? 'slate'} />
              {j < step.items.length - 1 && <FlowArrow direction="right" />}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-4 flex items-start gap-2.5 rounded-xl border border-white/10 bg-white/[0.02] px-4 py-3 sm:ml-[38px]">
        <HelpCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-400" />
        <p className="text-[12.5px] leading-relaxed text-slate-400">
          <span className="font-semibold text-slate-300">Why? </span>
          {step.why}
        </p>
      </div>

      {!isLast && (
        <div className="mt-5 flex justify-start pl-1 sm:pl-[38px]">
          <FlowArrow direction="down" />
        </div>
      )}
    </GlassCard>
  )
}

function Mini({ label, value, accent }) {
  return (
    <div>
      <div className="text-[10px] uppercase tracking-wide text-slate-500">{label}</div>
      <div className={`mt-0.5 text-[13.5px] font-bold ${accent ? 'text-amber-300' : 'text-white'}`}>{value}</div>
    </div>
  )
}
