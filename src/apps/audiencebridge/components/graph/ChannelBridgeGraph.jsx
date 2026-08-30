import { useMemo, useState } from 'react'
import { CHANNELS, BRIDGES, bridgeTier } from '../../data/mockData'

const WIDTH = 720
const HEIGHT = 420
const CX = WIDTH / 2
const CY = HEIGHT / 2 + 6
const RADIUS = 155

// Deterministic circular layout (no physics needed for a 6-node preview).
const POSITIONS = CHANNELS.map((c, i) => {
  const angle = (i / CHANNELS.length) * Math.PI * 2 - Math.PI / 2
  return {
    id: c.id,
    x: CX + RADIUS * Math.cos(angle),
    y: CY + RADIUS * Math.sin(angle) * 0.82,
  }
})
const posById = Object.fromEntries(POSITIONS.map((p) => [p.id, p]))

export default function ChannelBridgeGraph({ minStrength = 0.3 }) {
  const [hoverEdge, setHoverEdge] = useState(null)
  const [hoverNode, setHoverNode] = useState(null)
  const [mouse, setMouse] = useState({ x: 0, y: 0 })

  const edges = useMemo(
    () => BRIDGES.filter((b) => b.bridgeScore >= minStrength).sort((a, b) => a.bridgeScore - b.bridgeScore),
    [minStrength]
  )

  const activeNode = hoverNode ?? hoverEdge?.source ?? hoverEdge?.target ?? null

  return (
    <div
      className="relative w-full select-none"
      onMouseMove={(e) => {
        const rect = e.currentTarget.getBoundingClientRect()
        setMouse({ x: e.clientX - rect.left, y: e.clientY - rect.top })
      }}
    >
      <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="h-auto w-full">
        <defs>
          <radialGradient id="nodeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#5ad4ff" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#5ad4ff" stopOpacity="0" />
          </radialGradient>
        </defs>

        {/* Edges */}
        {edges.map((b) => {
          const p1 = posById[b.source]
          const p2 = posById[b.target]
          const tier = bridgeTier(b.bridgeScore)
          const isHover = hoverEdge === b
          const dimmed = activeNode && ![b.source, b.target].includes(activeNode) && !isHover
          const width = 1.2 + b.bridgeScore * 6.5
          return (
            <g key={`${b.source}-${b.target}`}>
              <line
                x1={p1.x}
                y1={p1.y}
                x2={p2.x}
                y2={p2.y}
                stroke={tier.color}
                strokeWidth={isHover ? width + 2.5 : width}
                strokeLinecap="round"
                opacity={dimmed ? 0.08 : isHover ? 0.95 : 0.38}
                style={{ transition: 'all 0.25s ease', cursor: 'pointer' }}
                onMouseEnter={() => setHoverEdge(b)}
                onMouseLeave={() => setHoverEdge(null)}
              />
            </g>
          )
        })}

        {/* Nodes */}
        {CHANNELS.map((c) => {
          const p = posById[c.id]
          const r = 18 + c.scale * 26
          const dimmed = activeNode && activeNode !== c.id
          return (
            <g
              key={c.id}
              style={{ cursor: 'pointer', transition: 'opacity 0.25s ease' }}
              opacity={dimmed ? 0.35 : 1}
              onMouseEnter={() => setHoverNode(c.id)}
              onMouseLeave={() => setHoverNode(null)}
            >
              <circle cx={p.x} cy={p.y} r={r + 14} fill="url(#nodeGlow)" />
              <circle
                cx={p.x}
                cy={p.y}
                r={r}
                fill="#0b1120"
                stroke={c.color}
                strokeWidth={activeNode === c.id ? 3 : 2}
                style={{ filter: activeNode === c.id ? `drop-shadow(0 0 10px ${c.color}aa)` : 'none', transition: 'all 0.25s ease' }}
              />
              <circle cx={p.x} cy={p.y} r={r - 6} fill={c.color} opacity={0.12} />
              <text
                x={p.x}
                y={p.y + r + 18}
                textAnchor="middle"
                className="pointer-events-none select-none"
                fontSize="12.5"
                fontWeight="700"
                fill={activeNode === c.id ? '#ffffff' : '#c7d0e3'}
              >
                {c.name}
              </text>
            </g>
          )
        })}
      </svg>

      {hoverEdge && (
        <div
          className="glass pointer-events-none absolute z-10 w-60 rounded-xl p-3.5 text-[12px] shadow-glow animate-fade-in"
          style={{
            left: Math.min(mouse.x + 16, WIDTH - 245),
            top: Math.max(mouse.y - 110, 4),
          }}
        >
          <div className="mb-2 text-[12.5px] font-bold text-white">
            {CHANNELS.find((c) => c.id === hoverEdge.source)?.name} ↔{' '}
            {CHANNELS.find((c) => c.id === hoverEdge.target)?.name}
          </div>
          <Row label="Audience Bridge Score" value={hoverEdge.bridgeScore.toFixed(2)} strong />
          <Row label="Diffusion Score" value={hoverEdge.diffusion.toFixed(2)} />
          <Row label="Topic Similarity" value={hoverEdge.topicSimilarity.toFixed(2)} />
          <Row label="Confidence" value={hoverEdge.confidence} />
        </div>
      )}
    </div>
  )
}

function Row({ label, value, strong }) {
  return (
    <div className="flex items-center justify-between py-0.5">
      <span className="text-slate-400">{label}</span>
      <span className={strong ? 'font-bold text-electric-300' : 'font-medium text-slate-200'}>{value}</span>
    </div>
  )
}
