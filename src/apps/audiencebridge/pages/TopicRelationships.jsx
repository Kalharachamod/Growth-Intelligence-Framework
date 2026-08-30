import { useMemo, useState } from 'react'
import { BarChart, Bar, Cell, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts'
import { PageHeader, GlassCard, SectionTitle } from '../components/ui'
import { CHANNELS, TOPICS, getBridge } from '../data/mockData'

function similarity(aId, bId) {
  if (aId === bId) return 1
  const br = getBridge(aId, bId)
  return br ? br.topicSimilarity : 0
}

function heatColor(v) {
  // interpolate between deep navy and electric cyan
  const alpha = 0.12 + v * 0.75
  return `rgba(34, 195, 255, ${alpha.toFixed(3)})`
}

export default function TopicRelationships() {
  const [activeTopic, setActiveTopic] = useState(TOPICS[0].id)
  const [hoverCell, setHoverCell] = useState(null)

  const topicChannelData = useMemo(() => {
    return [...CHANNELS]
      .map((c) => ({ name: c.name, affinity: Number((c.topicProfile[activeTopic] ?? 0).toFixed(2)), color: c.color }))
      .sort((a, b) => b.affinity - a.affinity)
  }, [activeTopic])

  const relatedChannels = topicChannelData.filter((c) => c.affinity >= 0.5)

  return (
    <div>
      <PageHeader
        eyebrow="Content Layer"
        title="Cross-Channel Topic Relationships"
        subtitle="Explore how channels relate through shared content topics — a key input to the Audience Bridge Score."
      />

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-5">
        {TOPICS.map((t) => {
          const active = activeTopic === t.id
          return (
            <button
              key={t.id}
              type="button"
              onClick={() => setActiveTopic(t.id)}
              className={`glass glass-hover rounded-2xl px-4 py-5 text-center transition ${
                active ? 'shadow-glow' : ''
              }`}
              style={active ? { borderColor: `${t.color}66` } : undefined}
            >
              <div className="text-[26px]">{t.icon}</div>
              <div className={`mt-2 text-[12.5px] font-bold ${active ? 'text-white' : 'text-slate-300'}`}>{t.name}</div>
            </button>
          )
        })}
      </div>

      <div className="mt-6 grid grid-cols-1 gap-5 xl:grid-cols-[1fr_1.1fr]">
        <GlassCard className="p-6" hover={false}>
          <SectionTitle className="mb-1">
            {TOPICS.find((t) => t.id === activeTopic)?.icon} {TOPICS.find((t) => t.id === activeTopic)?.name} — Channel
            Affinity
          </SectionTitle>
          <p className="mb-4 mt-1 text-[12px] text-slate-500">
            How strongly each channel's content is associated with this topic.
          </p>
          <ResponsiveContainer width="100%" height={280}>
            <BarChart data={topicChannelData} layout="vertical" margin={{ left: 8, right: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" horizontal={false} />
              <XAxis type="number" domain={[0, 1]} tick={{ fill: '#7f8cab', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                type="category"
                dataKey="name"
                width={90}
                tick={{ fill: '#c7d0e3', fontSize: 12, fontWeight: 600 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip
                cursor={{ fill: 'rgba(255,255,255,0.04)' }}
                contentStyle={{
                  background: '#0e1526',
                  border: '1px solid rgba(255,255,255,0.1)',
                  borderRadius: 10,
                  fontSize: 12,
                }}
                labelStyle={{ color: '#fff', fontWeight: 700 }}
              />
              <Bar dataKey="affinity" radius={[0, 6, 6, 0]}>
                {topicChannelData.map((entry) => (
                  <Cell key={entry.name} fill={entry.color} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>

          <div className="mt-2 flex flex-wrap gap-2">
            {relatedChannels.map((c) => (
              <span
                key={c.name}
                className="pill"
                style={{ color: c.color, background: `${c.color}1a`, borderColor: `${c.color}4d` }}
              >
                {c.name} · {c.affinity.toFixed(2)}
              </span>
            ))}
          </div>
        </GlassCard>

        <GlassCard className="p-6" hover={false}>
          <SectionTitle className="mb-1">Topic Similarity Matrix</SectionTitle>
          <p className="mb-4 mt-1 text-[12px] text-slate-500">
            Cosine-style similarity between channels' topic profiles. Darker cells indicate stronger overlap.
          </p>

          <div className="overflow-x-auto">
            <table className="w-full min-w-[480px] border-collapse text-[11.5px]">
              <thead>
                <tr>
                  <th className="w-24" />
                  {CHANNELS.map((c) => (
                    <th key={c.id} className="pb-2 text-center font-semibold text-slate-400" style={{ color: c.color }}>
                      {c.name}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CHANNELS.map((row) => (
                  <tr key={row.id}>
                    <td className="pr-2 text-right font-semibold text-slate-400">{row.name}</td>
                    {CHANNELS.map((col) => {
                      const v = similarity(row.id, col.id)
                      const isHover = hoverCell === `${row.id}:${col.id}`
                      return (
                        <td key={col.id} className="p-0.5 text-center">
                          <div
                            onMouseEnter={() => setHoverCell(`${row.id}:${col.id}`)}
                            onMouseLeave={() => setHoverCell(null)}
                            className="flex h-10 w-full min-w-[52px] cursor-pointer items-center justify-center rounded-md font-mono text-[11px] font-bold text-white transition"
                            style={{
                              background: heatColor(v),
                              outline: isHover ? '2px solid #5ad4ff' : '1px solid rgba(255,255,255,0.05)',
                            }}
                            title={`${row.name} ↔ ${col.name}: ${v.toFixed(2)}`}
                          >
                            {v.toFixed(2)}
                          </div>
                        </td>
                      )
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </GlassCard>
      </div>
    </div>
  )
}
