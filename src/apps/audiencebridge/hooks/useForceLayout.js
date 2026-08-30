import { useEffect, useRef, useState } from 'react'
import { forceSimulation, forceManyBody, forceLink, forceCenter, forceCollide, forceX, forceY } from 'd3-force'

// Runs a d3-force simulation over the given nodes/links and returns live
// positions. Nodes/links are cloned so the source data is never mutated.
// `chargeFor` / `radiusFor` let callers vary physics per node type.
export function useForceLayout({ nodes, links, width, height, chargeFor, radiusFor, linkDistance = 90 }) {
  const [tick, setTick] = useState(0)
  const simRef = useRef(null)
  const dataRef = useRef({ nodes: [], links: [] })

  useEffect(() => {
    if (!width || !height) return undefined

    const simNodes = nodes.map((n) => ({ ...n }))
    const nodeIndex = new Map(simNodes.map((n) => [n.id, n]))
    const simLinks = links
      .filter((l) => nodeIndex.has(l.source) && nodeIndex.has(l.target))
      .map((l) => ({ ...l }))

    const sim = forceSimulation(simNodes)
      .force(
        'link',
        forceLink(simLinks)
          .id((d) => d.id)
          .distance(linkDistance)
          .strength(0.35)
      )
      .force('charge', forceManyBody().strength((d) => (chargeFor ? chargeFor(d) : -220)))
      .force('center', forceCenter(width / 2, height / 2))
      .force('x', forceX(width / 2).strength(0.04))
      .force('y', forceY(height / 2).strength(0.06))
      .force(
        'collide',
        forceCollide().radius((d) => (radiusFor ? radiusFor(d) + 6 : 20))
      )
      .alpha(1)
      .alphaDecay(0.035)

    simRef.current = sim
    dataRef.current = { nodes: simNodes, links: simLinks }

    sim.on('tick', () => {
      setTick((t) => t + 1)
    })

    return () => {
      sim.stop()
      simRef.current = null
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes, links, width, height, linkDistance])

  const pin = (id, x, y) => {
    const n = dataRef.current.nodes.find((d) => d.id === id)
    if (n) {
      n.fx = x
      n.fy = y
      simRef.current?.alphaTarget(0.15).restart()
    }
  }

  const release = (id) => {
    const n = dataRef.current.nodes.find((d) => d.id === id)
    if (n) {
      n.fx = null
      n.fy = null
    }
    simRef.current?.alphaTarget(0)
  }

  const reheat = () => simRef.current?.alpha(0.8).restart()

  return { nodes: dataRef.current.nodes, links: dataRef.current.links, tick, pin, release, reheat }
}
