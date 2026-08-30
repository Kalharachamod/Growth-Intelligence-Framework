import { useMemo, useRef, useState, useCallback } from 'react'
import { ZoomIn, ZoomOut, RotateCcw } from 'lucide-react'
import { useForceLayout } from '../../hooks/useForceLayout'
import { buildHeteroGraph, channelById, topicById, CHANNELS, getBridge } from '../../data/mockData'

const WIDTH = 940
const HEIGHT = 600

const TYPE_META = {
  channel: { radiusBase: 17, radiusScale: 22, color: '#5ad4ff', label: 'Channel' },
  topic: { radiusBase: 13, radiusScale: 0, color: '#a78bfa', label: 'Topic' },
  video: { radiusBase: 6, radiusScale: 0, color: '#7f8cab', label: 'Video' },
  commenter: { radiusBase: 3.4, radiusScale: 0, color: '#3feee0', label: 'Commenter' },
}

function nodeColor(n) {
  if (n.type === 'channel') return channelById[n.ref]?.color ?? TYPE_META.channel.color
  if (n.type === 'topic') return topicById[n.ref]?.color ?? TYPE_META.topic.color
  if (n.type === 'commenter') return n.bridges?.length > 1 ? '#ffcc66' : TYPE_META.commenter.color
  return TYPE_META.video.color
}

function nodeRadius(n) {
  const meta = TYPE_META[n.type]
  if (n.type === 'channel') return meta.radiusBase + (n.size ?? 0.5) * meta.radiusScale
  return meta.radiusBase
}

// Weight used by the "minimum connection strength" filter.
function linkWeight(link) {
  if (link.kind !== 'comment') return 1
  return link.bridgeScore ?? 1
}

export default function HeteroGraph() {
  const containerRef = useRef(null)
  const { nodes: rawNodes, links: rawLinks } = useMemo(() => buildHeteroGraph(), [])

  // Attach bridge score to bridge-commenter comment links for strength filtering.
  const links = useMemo(() => {
    const nodeMap = Object.fromEntries(rawNodes.map((n) => [n.id, n]))
    return rawLinks.map((l) => {
      if (l.kind !== 'comment') return l
      const commenter = nodeMap[l.source]
      if (commenter?.bridges?.length > 1) {
        const br = getBridge(commenter.bridges[0], commenter.bridges[1])
        return { ...l, bridgeScore: br?.bridgeScore ?? 1 }
      }
      return { ...l, bridgeScore: 1 }
    })
  }, [rawNodes, rawLinks])

  const [visible, setVisible] = useState({ channel: true, topic: true, video: true, commenter: true })
  const [channelFilter, setChannelFilter] = useState('all')
  const [minStrength, setMinStrength] = useState(0)
  const [selected, setSelected] = useState(null) // { kind: 'node'|'edge', data }
  const [hoverId, setHoverId] = useState(null)
  const [view, setView] = useState({ k: 1, x: 0, y: 0 })
  const panState = useRef(null)
  const dragNode = useRef(null)

  const { nodes, links: simLinks, tick, pin, release, reheat } = useForceLayout({
    nodes: rawNodes,
    links,
    width: WIDTH,
    height: HEIGHT,
    linkDistance: 70,
    chargeFor: (d) => (d.type === 'channel' ? -900 : d.type === 'topic' ? -420 : d.type === 'video' ? -140 : -60),
    radiusFor: (d) => nodeRadius(d),
  })

  // Reachability set when a channel filter is active (BFS up to 4 hops so
  // cross-channel bridge pathways become visible: channel -> video ->
  // commenter -> other video -> other channel).
  const reachable = useMemo(() => {
    if (channelFilter === 'all') return null
    const adj = new Map()
    links.forEach((l) => {
      if (!adj.has(l.source)) adj.set(l.source, [])
      if (!adj.has(l.target)) adj.set(l.target, [])
      adj.get(l.source).push(l.target)
      adj.get(l.target).push(l.source)
    })
    const start = `channel:${channelFilter}`
    const seen = new Set([start])
    let frontier = [start]
    for (let depth = 0; depth < 4; depth++) {
      const next = []
      frontier.forEach((id) => {
        ;(adj.get(id) ?? []).forEach((nb) => {
          if (!seen.has(nb)) {
            seen.add(nb)
            next.push(nb)
          }
        })
      })
      frontier = next
    }
    return seen
  }, [channelFilter, links])

  const linkPassesStrength = useCallback((l) => linkWeight(l) >= minStrength, [minStrength])

  const visibleNodeIds = useMemo(() => {
    const ids = new Set()
    nodes.forEach((n) => {
      if (!visible[n.type]) return
      if (reachable && !reachable.has(n.id)) return
      ids.add(n.id)
    })
    return ids
  }, [nodes, visible, reachable])

  const visibleLinks = simLinks.filter((l) => {
    const s = typeof l.source === 'object' ? l.source.id : l.source
    const t = typeof l.target === 'object' ? l.target.id : l.target
    if (!visibleNodeIds.has(s) || !visibleNodeIds.has(t)) return false
    return linkPassesStrength(l)
  })

  // After removing links, drop now-fully-isolated commenter/video nodes for clarity.
  const connectedIds = useMemo(() => {
    const s = new Set()
    visibleLinks.forEach((l) => {
      s.add(typeof l.source === 'object' ? l.source.id : l.source)
      s.add(typeof l.target === 'object' ? l.target.id : l.target)
    })
    return s
  }, [visibleLinks])

  const visibleNodes = nodes.filter((n) => {
    if (!visibleNodeIds.has(n.id)) return false
    if ((n.type === 'commenter' || n.type === 'video') && !connectedIds.has(n.id)) return false
    return true
  })

  const highlightIds = useMemo(() => {
    if (!selected) return null
    if (selected.kind === 'node') {
      const s = new Set([selected.data.id])
      visibleLinks.forEach((l) => {
        const sId = typeof l.source === 'object' ? l.source.id : l.source
        const tId = typeof l.target === 'object' ? l.target.id : l.target
        if (sId === selected.data.id) s.add(tId)
        if (tId === selected.data.id) s.add(sId)
      })
      return s
    }
    if (selected.kind === 'edge') {
      const sId = typeof selected.data.source === 'object' ? selected.data.source.id : selected.data.source
      const tId = typeof selected.data.target === 'object' ? selected.data.target.id : selected.data.target
      return new Set([sId, tId])
    }
    return null
  }, [selected, visibleLinks])

  // ---- pan & zoom -----------------------------------------------------
  const clampK = (k) => Math.max(0.45, Math.min(2.4, k))

  const onWheel = (e) => {
    e.preventDefault()
    const rect = containerRef.current.getBoundingClientRect()
    const mx = ((e.clientX - rect.left) / rect.width) * WIDTH
    const my = ((e.clientY - rect.top) / rect.height) * HEIGHT
    setView((v) => {
      const nextK = clampK(v.k * (e.deltaY > 0 ? 0.9 : 1.1))
      const scaleRatio = nextK / v.k
      return {
        k: nextK,
        x: mx - (mx - v.x) * scaleRatio,
        y: my - (my - v.y) * scaleRatio,
      }
    })
  }

  const toGraphCoords = (clientX, clientY) => {
    const rect = containerRef.current.getBoundingClientRect()
    const px = ((clientX - rect.left) / rect.width) * WIDTH
    const py = ((clientY - rect.top) / rect.height) * HEIGHT
    return { x: (px - view.x) / view.k, y: (py - view.y) / view.k }
  }

  const onBackgroundMouseDown = (e) => {
    panState.current = { startX: e.clientX, startY: e.clientY, ox: view.x, oy: view.y }
  }

  const onMouseMove = (e) => {
    if (dragNode.current) {
      const { x, y } = toGraphCoords(e.clientX, e.clientY)
      pin(dragNode.current, x, y)
      return
    }
    if (panState.current) {
      const dx = e.clientX - panState.current.startX
      const dy = e.clientY - panState.current.startY
      setView((v) => ({ ...v, x: panState.current.ox + dx, y: panState.current.oy + dy }))
    }
  }

  const endInteractions = () => {
    if (dragNode.current) {
      release(dragNode.current)
      dragNode.current = null
    }
    panState.current = null
  }

  const zoomBy = (factor) => setView((v) => ({ ...v, k: clampK(v.k * factor) }))
  const resetAll = () => {
    setView({ k: 1, x: 0, y: 0 })
    setChannelFilter('all')
    setMinStrength(0)
    setSelected(null)
    setVisible({ channel: true, topic: true, video: true, commenter: true })
    reheat()
  }

  const toggle = (key) => setVisible((v) => ({ ...v, [key]: !v[key] }))

  return (
    <div className="grid grid-cols-1 gap-5 xl:grid-cols-[260px_1fr]">
      {/* Controls */}
      <div className="space-y-4">
        <ControlPanel title="Node Types">
          {Object.entries(TYPE_META).map(([key, meta]) => (
            <label key={key} className="flex cursor-pointer items-center justify-between py-1.5 text-[13px]">
              <span className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full" style={{ background: meta.color }} />
                {meta.label}s
              </span>
              <input
                type="checkbox"
                checked={visible[key]}
                onChange={() => toggle(key)}
                className="h-4 w-4 accent-electric-500"
              />
            </label>
          ))}
        </ControlPanel>

        <ControlPanel title="Channel Filter">
          <select
            value={channelFilter}
            onChange={(e) => setChannelFilter(e.target.value)}
            className="w-full rounded-lg border border-white/10 bg-navy-800/80 px-2.5 py-2 text-[12.5px] text-slate-200 outline-none focus:border-electric-500/50"
          >
            <option value="all">All Channels</option>
            {CHANNELS.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
              </option>
            ))}
          </select>
          <p className="mt-2 text-[11px] leading-relaxed text-slate-500">
            Focuses the graph on one channel's pathways — including onward links into channels it bridges to.
          </p>
        </ControlPanel>

        <ControlPanel title="Min. Connection Strength">
          <input
            type="range"
            min={0}
            max={1}
            step={0.05}
            value={minStrength}
            onChange={(e) => setMinStrength(parseFloat(e.target.value))}
            className="w-full accent-electric-500"
          />
          <div className="mt-1 flex justify-between text-[11px] text-slate-500">
            <span>0.00</span>
            <span className="font-mono font-semibold text-electric-300">{minStrength.toFixed(2)}</span>
            <span>1.00</span>
          </div>
        </ControlPanel>

        <ControlPanel title="View">
          <div className="flex gap-2">
            <IconBtn onClick={() => zoomBy(1.25)} title="Zoom in">
              <ZoomIn className="h-4 w-4" />
            </IconBtn>
            <IconBtn onClick={() => zoomBy(0.8)} title="Zoom out">
              <ZoomOut className="h-4 w-4" />
            </IconBtn>
            <IconBtn onClick={resetAll} title="Reset graph">
              <RotateCcw className="h-4 w-4" />
            </IconBtn>
          </div>
        </ControlPanel>

        <ControlPanel title="Legend">
          <LegendRow color={TYPE_META.channel.color} label="Channel" desc="Media channel node" />
          <LegendRow color={TYPE_META.topic.color} label="Topic" desc="Content topic cluster" />
          <LegendRow color={TYPE_META.video.color} label="Video" desc="Individual video" />
          <LegendRow color={TYPE_META.commenter.color} label="Commenter" desc="Anonymized viewer" />
          <LegendRow color="#ffcc66" label="Bridge Commenter" desc="Comments across 2+ channels" />
        </ControlPanel>
      </div>

      {/* Graph canvas */}
      <div className="glass relative overflow-hidden rounded-2xl" style={{ minHeight: 560 }}>
        <div
          ref={containerRef}
          className="relative h-full w-full cursor-grab active:cursor-grabbing"
          style={{ minHeight: 560 }}
          onWheel={onWheel}
          onMouseDown={onBackgroundMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={endInteractions}
          onMouseLeave={endInteractions}
        >
          <svg viewBox={`0 0 ${WIDTH} ${HEIGHT}`} className="h-full w-full select-none">
            <g transform={`translate(${view.x},${view.y}) scale(${view.k})`}>
              {visibleLinks.map((l, i) => {
                const s = typeof l.source === 'object' ? l.source : nodes.find((n) => n.id === l.source)
                const t = typeof l.target === 'object' ? l.target : nodes.find((n) => n.id === l.target)
                if (!s || !t) return null
                const isSelected = selected?.kind === 'edge' && selected.data === l
                const dim = highlightIds && (!highlightIds.has(s.id) || !highlightIds.has(t.id))
                const strokeColor = l.kind === 'comment' ? '#3feee0' : l.kind === 'video-topic' ? '#a78bfa' : '#5ad4ff'
                return (
                  <line
                    key={i}
                    x1={s.x}
                    y1={s.y}
                    x2={t.x}
                    y2={t.y}
                    stroke={strokeColor}
                    strokeWidth={isSelected ? 2.6 : l.kind === 'comment' ? 0.9 : 1.3}
                    opacity={dim ? 0.05 : isSelected ? 0.9 : l.kind === 'comment' ? 0.22 : 0.3}
                    style={{ cursor: 'pointer', transition: 'opacity 0.2s ease' }}
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelected({ kind: 'edge', data: l })
                    }}
                  />
                )
              })}

              {visibleNodes.map((n) => {
                const r = nodeRadius(n)
                const dim = highlightIds && !highlightIds.has(n.id)
                const isSelected = selected?.kind === 'node' && selected.data.id === n.id
                const isHover = hoverId === n.id
                return (
                  <g
                    key={n.id}
                    transform={`translate(${n.x},${n.y})`}
                    opacity={dim ? 0.12 : 1}
                    style={{ cursor: 'pointer', transition: 'opacity 0.2s ease' }}
                    onMouseDown={(e) => {
                      e.stopPropagation()
                      dragNode.current = n.id
                    }}
                    onMouseEnter={() => setHoverId(n.id)}
                    onMouseLeave={() => setHoverId(null)}
                    onClick={(e) => {
                      e.stopPropagation()
                      setSelected({ kind: 'node', data: n })
                      if (n.type === 'channel') setChannelFilter((cf) => (cf === n.ref ? 'all' : cf))
                    }}
                  >
                    <circle
                      r={r}
                      fill={n.type === 'channel' || n.type === 'topic' ? `${nodeColor(n)}22` : nodeColor(n)}
                      stroke={nodeColor(n)}
                      strokeWidth={isSelected || isHover ? 2.6 : 1.4}
                      style={{ filter: isSelected ? `drop-shadow(0 0 8px ${nodeColor(n)}aa)` : 'none' }}
                    />
                    {n.type === 'topic' && (
                      <text textAnchor="middle" dy="4" fontSize="12">
                        {topicById[n.ref]?.icon}
                      </text>
                    )}
                    {(n.type === 'channel' || n.type === 'topic') && (
                      <text
                        y={r + 13}
                        textAnchor="middle"
                        fontSize={n.type === 'channel' ? 11.5 : 10}
                        fontWeight="700"
                        fill={isHover || isSelected ? '#ffffff' : '#aab4cc'}
                      >
                        {n.label}
                      </text>
                    )}
                  </g>
                )
              })}
            </g>
          </svg>

          <div className="pointer-events-none absolute left-3 top-3 rounded-lg border border-white/10 bg-navy-900/70 px-2.5 py-1 text-[10.5px] text-slate-500 backdrop-blur">
            {visibleNodes.length} nodes · {visibleLinks.length} links shown
          </div>
        </div>

        {selected && (
          <DetailPanel selected={selected} onClose={() => setSelected(null)} />
        )}
      </div>
    </div>
  )
}

function ControlPanel({ title, children }) {
  return (
    <div className="glass rounded-2xl p-4">
      <div className="kpi-label mb-2.5">{title}</div>
      {children}
    </div>
  )
}

function IconBtn({ children, ...rest }) {
  return (
    <button
      type="button"
      {...rest}
      className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition hover:border-electric-500/40 hover:text-electric-300"
    >
      {children}
    </button>
  )
}

function LegendRow({ color, label, desc }) {
  return (
    <div className="flex items-center gap-2.5 py-1">
      <span className="h-2.5 w-2.5 shrink-0 rounded-full" style={{ background: color, boxShadow: `0 0 6px ${color}` }} />
      <div className="min-w-0">
        <div className="text-[12px] font-semibold text-slate-200">{label}</div>
        <div className="truncate text-[10.5px] text-slate-500">{desc}</div>
      </div>
    </div>
  )
}

function DetailPanel({ selected, onClose }) {
  const { kind, data } = selected
  let title = ''
  let rows = []

  if (kind === 'node') {
    if (data.type === 'channel') {
      const c = channelById[data.ref]
      title = `Channel · ${c.name}`
      rows = [
        ['Category', c.category],
        ['Subscribers', c.subscribersLabel],
        ['Videos', c.videosLabel],
        ['Status', c.status],
      ]
    } else if (data.type === 'topic') {
      const t = topicById[data.ref]
      title = `Topic · ${t.name}`
      rows = [['Cluster', `${t.icon} ${t.name}`]]
    } else if (data.type === 'video') {
      title = `Video · ${data.label}`
      rows = [
        ['Channel', channelById[data.channelId]?.name],
        ['Topic', topicById[data.topicId]?.name],
      ]
    } else {
      title = data.label
      rows =
        data.bridges?.length > 1
          ? [
              ['Type', 'Bridge Commenter'],
              ['Channels touched', data.bridges.map((id) => channelById[id]?.name).join(' ↔ ')],
            ]
          : [['Type', 'Single-channel commenter'], ['Channel', channelById[data.bridges?.[0]]?.name]]
    }
  } else {
    const s = typeof data.source === 'object' ? data.source : null
    const t = typeof data.target === 'object' ? data.target : null
    title = 'Relationship'
    if (data.kind === 'video-channel') rows = [['Video', s?.label], ['Belongs to', t?.label]]
    else if (data.kind === 'video-topic') rows = [['Video', s?.label], ['Associated topic', t?.label]]
    else rows = [['Commenter', s?.label], ['Commented on', t?.label], ['Link strength', (data.bridgeScore ?? 1).toFixed(2)]]
  }

  return (
    <div className="glass absolute bottom-3 right-3 w-72 animate-scale-in rounded-xl p-4 text-[12.5px] shadow-glow">
      <div className="mb-2 flex items-center justify-between">
        <div className="font-bold text-white">{title}</div>
        <button onClick={onClose} className="text-slate-500 hover:text-slate-300">
          ✕
        </button>
      </div>
      {rows.map(([k, v]) => (
        <div key={k} className="flex items-center justify-between border-t divider py-1.5 first:border-t-0">
          <span className="text-slate-500">{k}</span>
          <span className="font-medium text-slate-200">{v}</span>
        </div>
      ))}
    </div>
  )
}
