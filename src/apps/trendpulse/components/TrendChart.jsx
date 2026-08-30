// TrendChart — the reusable topic-prevalence time-series chart used across
// TrendPulse AI (Overview, Momentum Explorer, Channel Analysis, Topic Trends,
// Topic Detail).
//
// Renders one or more prevalence lines over time, plus an optional
// changepoint: a vertical marker and a shaded "post-changepoint momentum"
// band from the changepoint to the end of the series.
import {
  ComposedChart, Line, Area, XAxis, YAxis, Tooltip, Legend, ResponsiveContainer,
  CartesianGrid, ReferenceLine, ReferenceArea,
} from 'recharts'
import { Activity } from 'lucide-react'

// A compact labelled marker chip for chart headers / legends.
export function ChangepointMarker({ date, label = 'Detected Changepoint', className = '' }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-400/10 px-2.5 py-1 text-[11px] font-semibold text-amber-200 ${className}`}
    >
      <span className="text-[13px] leading-none">⟂</span>
      {label}
      {date && <span className="font-mono text-amber-300/80">{date}</span>}
    </span>
  )
}

const fmtDate = (d) => (typeof d === 'string' ? d.slice(5) : d) // MM-DD

export default function TrendChart({
  data,
  lines,
  changepointDate,
  changepointLabel = 'Detected Changepoint',
  baselineKey,
  height = 380,
  yUnit = '%',
  yLabel = 'Topic prevalence',
  showPostArea = true,
}) {
  const lastDate = data[data.length - 1]?.date

  return (
    <ResponsiveContainer width="100%" height={height}>
      <ComposedChart data={data} margin={{ top: 12, right: 22, bottom: 6, left: 4 }}>
        <defs>
          <linearGradient id="tpPostBand" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffcc66" stopOpacity={0.16} />
            <stop offset="100%" stopColor="#ffcc66" stopOpacity={0.02} />
          </linearGradient>
        </defs>
        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
        <XAxis
          dataKey="date"
          tickFormatter={fmtDate}
          tick={{ fill: '#7f8cab', fontSize: 10.5 }}
          axisLine={false}
          tickLine={false}
          minTickGap={16}
        />
        <YAxis
          unit={yUnit}
          tick={{ fill: '#7f8cab', fontSize: 11 }}
          axisLine={false}
          tickLine={false}
          width={46}
          label={{ value: yLabel, angle: -90, position: 'insideLeft', fill: '#7f8cab', fontSize: 11, offset: 8 }}
        />
        <Tooltip
          contentStyle={{ background: '#0e1526', border: '1px solid rgba(255,255,255,0.1)', borderRadius: 10, fontSize: 12 }}
          labelStyle={{ color: '#fff', fontWeight: 700 }}
          formatter={(v, n) => [v == null ? '—' : `${Number(v).toFixed(1)}${yUnit}`, n]}
        />
        <Legend wrapperStyle={{ fontSize: 11.5, color: '#c7d0e3', paddingTop: 6 }} />

        {changepointDate && showPostArea && (
          <ReferenceArea x1={changepointDate} x2={lastDate} fill="url(#tpPostBand)" stroke="none" />
        )}

        {baselineKey && (
          <Line
            type="monotone"
            dataKey={baselineKey}
            name="Normal baseline"
            stroke="#7f8cab"
            strokeWidth={1.5}
            strokeDasharray="5 5"
            dot={false}
            isAnimationActive={false}
          />
        )}

        {lines.map((l) =>
          l.area ? (
            <Area
              key={l.key}
              type="monotone"
              dataKey={l.key}
              name={l.name}
              stroke={l.color}
              strokeWidth={l.width ?? 2}
              fill={l.color}
              fillOpacity={0.08}
              dot={l.dot ?? false}
              connectNulls
            />
          ) : (
            <Line
              key={l.key}
              type="monotone"
              dataKey={l.key}
              name={l.name}
              stroke={l.color}
              strokeWidth={l.width ?? (l.highlight ? 3 : 1.8)}
              strokeDasharray={l.dash}
              strokeOpacity={l.dim ? 0.4 : 1}
              dot={l.dot ?? false}
              activeDot={{ r: 4 }}
              connectNulls
            />
          ),
        )}

        {changepointDate && (
          <ReferenceLine
            x={changepointDate}
            stroke="#ffcc66"
            strokeWidth={1.6}
            strokeDasharray="4 3"
            label={{ value: `⟂ ${changepointLabel}`, position: 'top', fill: '#ffcc66', fontSize: 10.5, fontWeight: 700 }}
          />
        )}
      </ComposedChart>
    </ResponsiveContainer>
  )
}

export { Activity }
