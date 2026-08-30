// Composable primitives for the pipeline / workflow diagrams on the Overview
// and Methodology pages. Paired with the other components' FlowDiagram
// primitives, retuned to the amber accent.
import { ArrowDown, ArrowRight } from 'lucide-react'

const ACCENTS = {
  amber: 'border-amber-400/30 shadow-glow',
  cyan: 'border-cyan-500/30 shadow-glow',
  electric: 'border-electric-500/30 shadow-glow',
  violet: 'border-violet-500/30 shadow-glow-violet',
  slate: 'border-white/10',
}

export function FlowNode({ title, detail, icon: Icon, accent = 'slate', compact = false }) {
  return (
    <div
      className={`glass glass-hover rounded-xl border ${ACCENTS[accent] ?? ACCENTS.slate} ${
        compact ? 'px-4 py-2.5' : 'px-5 py-4'
      } text-center`}
    >
      <div className="flex items-center justify-center gap-2">
        {Icon && <Icon className="h-4 w-4 text-amber-400" strokeWidth={2.2} />}
        <div className={`font-semibold text-white ${compact ? 'text-[12.5px]' : 'text-[13.5px]'}`}>{title}</div>
      </div>
      {detail && <div className={`mt-1 text-slate-500 ${compact ? 'text-[11px]' : 'text-[12px]'}`}>{detail}</div>}
    </div>
  )
}

export function FlowArrow({ direction = 'down' }) {
  const Icon = direction === 'down' ? ArrowDown : ArrowRight
  return (
    <div className={`flex items-center justify-center text-amber-500/50 ${direction === 'down' ? 'py-1' : 'px-1'}`}>
      <Icon className="h-4 w-4 animate-pulse-slow" />
    </div>
  )
}

export function FlowSequence({ items, compact = false }) {
  return (
    <div className="flex flex-col items-stretch">
      {items.map((item, i) => (
        <div key={item.title} className="flex flex-col items-center">
          <FlowNode {...item} compact={compact} />
          {i < items.length - 1 && <FlowArrow direction="down" />}
        </div>
      ))}
    </div>
  )
}
