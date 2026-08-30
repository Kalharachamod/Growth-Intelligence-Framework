// SHAP-style feature contribution chart.
//
// Renders a horizontal diverging bar per feature: positive contributions
// extend right (they increase the predicted probability of ABOVE-BASELINE
// performance), negative contributions extend left (they decrease it).
//
// `contributions`: [{ feature: string, value: number, key?: string }]
import { SlidersHorizontal } from 'lucide-react'
import { SectionTitle } from './ui'

export default function FeatureContributionChart({
  contributions = [],
  title = 'Why did the model predict this?',
  baseValue,
  output,
  className = '',
}) {
  const sorted = [...contributions].sort((a, b) => b.value - a.value)
  const max = Math.max(0.0001, ...sorted.map((c) => Math.abs(c.value)))

  return (
    <div className={className}>
      <div className="mb-3 flex items-center gap-2">
        <SlidersHorizontal className="h-4 w-4 text-cyan-400" />
        <SectionTitle>{title}</SectionTitle>
      </div>

      <div className="space-y-2">
        {sorted.map((c) => {
          const positive = c.value >= 0
          const widthPct = (Math.abs(c.value) / max) * 50 // half-width max
          return (
            <div key={c.key ?? c.feature} className="flex items-center gap-3">
              <div className="w-1/3 shrink-0 text-right text-[12px] leading-tight text-slate-300">{c.feature}</div>
              <div className="relative flex h-7 flex-1 items-center">
                {/* centre line */}
                <div className="absolute left-1/2 top-0 h-full w-px bg-white/15" />
                <div
                  className="absolute h-4 rounded-[4px]"
                  style={{
                    left: positive ? '50%' : `${50 - widthPct}%`,
                    width: `${widthPct}%`,
                    background: positive
                      ? 'linear-gradient(90deg, rgba(63,238,224,0.35), rgba(63,238,224,0.9))'
                      : 'linear-gradient(90deg, rgba(255,138,138,0.9), rgba(255,138,138,0.35))',
                    boxShadow: positive
                      ? '0 0 12px rgba(63,238,224,0.35)'
                      : '0 0 12px rgba(255,138,138,0.3)',
                  }}
                />
              </div>
              <div
                className={`w-12 shrink-0 text-right font-mono text-[12px] font-semibold ${
                  positive ? 'text-cyan-300' : 'text-red-300'
                }`}
              >
                {positive ? '+' : ''}
                {c.value.toFixed(2)}
              </div>
            </div>
          )
        })}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-slate-500">
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-cyan-400" /> Increases above-baseline probability
        </span>
        <span className="flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-[3px] bg-red-400" /> Decreases above-baseline probability
        </span>
      </div>

      {baseValue != null && output != null && (
        <p className="mt-3 text-[11.5px] leading-relaxed text-slate-500">
          Base rate <span className="font-mono text-slate-300">{baseValue.toFixed(2)}</span> + summed feature
          contributions ≈ model output{' '}
          <span className="font-mono text-cyan-300">{output.toFixed(2)}</span>. Positive values increase the predicted
          probability of above-baseline performance; negative values decrease it.
        </p>
      )}
    </div>
  )
}
