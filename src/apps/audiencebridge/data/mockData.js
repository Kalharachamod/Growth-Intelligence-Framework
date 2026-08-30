// ============================================================================
// AudienceBridge AI — Mock Research Data
// ----------------------------------------------------------------------------
// This file is the single source of truth for the prototype's mock dataset.
// It is intentionally shaped so a future backend / graph-ML pipeline can
// replace it with real API responses without touching component code:
// keep the same field names and this UI keeps working.
// ============================================================================

export const CHANNEL_COLORS = {
  'tv-derana': '#5ad4ff',
  'ada-derana': '#3feee0',
  etunes: '#a78bfa',
  'dream-star': '#ff8fd8',
  'fm-derana': '#ffcc66',
  'aruna-lk': '#7df9e6',
}

export const CHANNELS = [
  {
    id: 'tv-derana',
    name: 'TV Derana',
    category: 'News',
    subscribers: 1_200_000,
    subscribersLabel: '1.2M',
    videos: 45_200,
    videosLabel: '45.2K',
    color: CHANNEL_COLORS['tv-derana'],
    scale: 0.95,
    status: 'Established Leader',
    topicProfile: { music: 0.05, talent: 0.03, entertainment: 0.1, news: 0.95, lifestyle: 0.15 },
  },
  {
    id: 'ada-derana',
    name: 'Ada Derana',
    category: 'News',
    subscribers: 2_100_000,
    subscribersLabel: '2.1M',
    videos: 62_400,
    videosLabel: '62.4K',
    color: CHANNEL_COLORS['ada-derana'],
    scale: 1,
    status: 'Established Leader',
    topicProfile: { music: 0.04, talent: 0.02, entertainment: 0.08, news: 0.97, lifestyle: 0.1 },
  },
  {
    id: 'etunes',
    name: 'eTunes',
    category: 'Music & Entertainment',
    subscribers: 890_000,
    subscribersLabel: '890K',
    videos: 7_200,
    videosLabel: '7.2K',
    color: CHANNEL_COLORS.etunes,
    scale: 0.72,
    status: 'High Connectivity Hub',
    topicProfile: { music: 0.92, talent: 0.55, entertainment: 0.7, news: 0.05, lifestyle: 0.3 },
  },
  {
    id: 'dream-star',
    name: 'Dream Star',
    category: 'Talent Show / Entertainment',
    subscribers: 640_000,
    subscribersLabel: '640K',
    videos: 3_100,
    videosLabel: '3.1K',
    color: CHANNEL_COLORS['dream-star'],
    scale: 0.6,
    status: 'High Connectivity Hub',
    topicProfile: { music: 0.75, talent: 0.95, entertainment: 0.8, news: 0.04, lifestyle: 0.35 },
  },
  {
    id: 'fm-derana',
    name: 'FM Derana',
    category: 'Music & Lifestyle Radio',
    subscribers: 410_000,
    subscribersLabel: '410K',
    videos: 5_400,
    videosLabel: '5.4K',
    color: CHANNEL_COLORS['fm-derana'],
    scale: 0.5,
    status: 'Growth Opportunity',
    topicProfile: { music: 0.85, talent: 0.4, entertainment: 0.6, news: 0.1, lifestyle: 0.72 },
  },
  {
    id: 'aruna-lk',
    name: 'Aruna.lk',
    category: 'Entertainment & Lifestyle',
    subscribers: 164_000,
    subscribersLabel: '164K',
    videos: 11_515,
    videosLabel: '11,515',
    color: CHANNEL_COLORS['aruna-lk'],
    scale: 0.4,
    status: 'Growth Opportunity',
    topicProfile: { music: 0.55, talent: 0.42, entertainment: 0.78, news: 0.08, lifestyle: 0.65 },
  },
]

export const channelById = Object.fromEntries(CHANNELS.map((c) => [c.id, c]))

export const TOPICS = [
  { id: 'music', name: 'Music & Artists', icon: '🎵', color: '#5ad4ff' },
  { id: 'talent', name: 'Talent Shows', icon: '🎤', color: '#a78bfa' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#ff8fd8' },
  { id: 'news', name: 'News', icon: '📰', color: '#7f8cab' },
  { id: 'lifestyle', name: 'Lifestyle', icon: '🌟', color: '#ffcc66' },
]

export const topicById = Object.fromEntries(TOPICS.map((t) => [t.id, t]))

// ----------------------------------------------------------------------------
// Pairwise Audience Bridge records — the core research output.
// Every channel pair (15 for 6 channels) carries the four signal components
// that are fused into the final Audience Bridge Score.
// ----------------------------------------------------------------------------
export const BRIDGES = [
  {
    source: 'etunes',
    target: 'dream-star',
    bridgeScore: 0.88,
    diffusion: 0.91,
    topicSimilarity: 0.84,
    confidence: 'High',
    sharedCommenters: 353,
  },
  {
    source: 'dream-star',
    target: 'fm-derana',
    bridgeScore: 0.82,
    diffusion: 0.79,
    topicSimilarity: 0.87,
    confidence: 'High',
    sharedCommenters: 126,
  },
  {
    source: 'tv-derana',
    target: 'etunes',
    bridgeScore: 0.74,
    diffusion: 0.77,
    topicSimilarity: 0.7,
    confidence: 'Medium',
    sharedCommenters: 119,
  },
  {
    source: 'etunes',
    target: 'fm-derana',
    bridgeScore: 0.71,
    diffusion: 0.73,
    topicSimilarity: 0.69,
    confidence: 'High',
    sharedCommenters: 77,
  },
  {
    source: 'aruna-lk',
    target: 'etunes',
    bridgeScore: 0.81,
    diffusion: 0.86,
    topicSimilarity: 0.79,
    confidence: 'High',
    sharedCommenters: 98,
  },
  {
    source: 'aruna-lk',
    target: 'dream-star',
    bridgeScore: 0.76,
    diffusion: 0.74,
    topicSimilarity: 0.73,
    confidence: 'Medium',
    sharedCommenters: 61,
  },
  {
    source: 'aruna-lk',
    target: 'fm-derana',
    bridgeScore: 0.69,
    diffusion: 0.66,
    topicSimilarity: 0.71,
    confidence: 'Medium',
    sharedCommenters: 54,
  },
  {
    source: 'tv-derana',
    target: 'ada-derana',
    bridgeScore: 0.79,
    diffusion: 0.83,
    topicSimilarity: 0.91,
    confidence: 'High',
    sharedCommenters: 612,
  },
  {
    source: 'tv-derana',
    target: 'dream-star',
    bridgeScore: 0.38,
    diffusion: 0.41,
    topicSimilarity: 0.33,
    confidence: 'Medium',
    sharedCommenters: 28,
  },
  {
    source: 'tv-derana',
    target: 'fm-derana',
    bridgeScore: 0.55,
    diffusion: 0.52,
    topicSimilarity: 0.61,
    confidence: 'Medium',
    sharedCommenters: 64,
  },
  {
    source: 'tv-derana',
    target: 'aruna-lk',
    bridgeScore: 0.34,
    diffusion: 0.36,
    topicSimilarity: 0.3,
    confidence: 'Low',
    sharedCommenters: 19,
  },
  {
    source: 'ada-derana',
    target: 'etunes',
    bridgeScore: 0.44,
    diffusion: 0.47,
    topicSimilarity: 0.39,
    confidence: 'Medium',
    sharedCommenters: 41,
  },
  {
    source: 'ada-derana',
    target: 'dream-star',
    bridgeScore: 0.37,
    diffusion: 0.39,
    topicSimilarity: 0.34,
    confidence: 'Low',
    sharedCommenters: 22,
  },
  {
    source: 'ada-derana',
    target: 'fm-derana',
    bridgeScore: 0.49,
    diffusion: 0.46,
    topicSimilarity: 0.55,
    confidence: 'Medium',
    sharedCommenters: 47,
  },
  {
    source: 'ada-derana',
    target: 'aruna-lk',
    bridgeScore: 0.31,
    diffusion: 0.33,
    topicSimilarity: 0.28,
    confidence: 'Low',
    sharedCommenters: 15,
  },
]

export function getBridge(a, b) {
  return BRIDGES.find(
    (br) => (br.source === a && br.target === b) || (br.source === b && br.target === a)
  )
}

export function bridgesForChannel(channelId) {
  return BRIDGES.filter((br) => br.source === channelId || br.target === channelId).map((br) => {
    const otherId = br.source === channelId ? br.target : br.source
    return { ...br, otherId }
  })
}

export function bridgeTier(score) {
  if (score >= 0.8) return { label: 'Strong', color: '#3feee0' }
  if (score >= 0.55) return { label: 'Medium', color: '#5ad4ff' }
  return { label: 'Weak', color: '#7f8cab' }
}

export const RANKED_BRIDGES = [...BRIDGES].sort((a, b) => b.bridgeScore - a.bridgeScore)

// The Overview page's headline "Top Audience Bridges" table is pinned to
// this curated set (rather than a raw top-N sort) so the portfolio's
// flagship relationships are always front and center.
export const OVERVIEW_TOP_BRIDGES = [
  getBridgeRef('etunes', 'dream-star'),
  getBridgeRef('dream-star', 'fm-derana'),
  getBridgeRef('tv-derana', 'etunes'),
  getBridgeRef('etunes', 'fm-derana'),
]

function getBridgeRef(a, b) {
  return BRIDGES.find((br) => (br.source === a && br.target === b) || (br.source === b && br.target === a))
}

// ----------------------------------------------------------------------------
// Research evidence — feasibility-study sample data
// ----------------------------------------------------------------------------
export const EVIDENCE_TABLE = [
  { id: 'tv-derana', videosSampled: 100, comments: 2158, uniqueCommenters: 1415, authorIdAvailability: 100 },
  { id: 'ada-derana', videosSampled: 100, comments: 590, uniqueCommenters: 520, authorIdAvailability: 100 },
  { id: 'etunes', videosSampled: 100, comments: 6853, uniqueCommenters: 5085, authorIdAvailability: 100 },
  { id: 'dream-star', videosSampled: 100, comments: 8320, uniqueCommenters: 4850, authorIdAvailability: 100 },
  { id: 'aruna-lk', videosSampled: 100, comments: 620, uniqueCommenters: 567, authorIdAvailability: 100 },
  { id: 'fm-derana', videosSampled: 100, comments: 1753, uniqueCommenters: 1369, authorIdAvailability: 100 },
]

export function evidenceConfidence(uniqueCommenters) {
  if (uniqueCommenters >= 3000) return 'High'
  if (uniqueCommenters >= 800) return 'Medium'
  return 'Low'
}

// Shown in this exact order first (the portfolio's headline pairs), then
// backfilled with the remaining pairs sorted by raw shared-commenter count.
const PINNED_SIGNAL_PAIRS = [
  ['etunes', 'dream-star'],
  ['dream-star', 'fm-derana'],
  ['tv-derana', 'etunes'],
  ['etunes', 'fm-derana'],
]
const pinnedSignals = PINNED_SIGNAL_PAIRS.map(([a, b]) => getBridgeRef(a, b))
const remainingSignals = [...BRIDGES]
  .filter((br) => !pinnedSignals.includes(br))
  .sort((a, b) => b.sharedCommenters - a.sharedCommenters)
export const SHARED_COMMENTER_SIGNALS = [...pinnedSignals, ...remainingSignals].slice(0, 8)

// ----------------------------------------------------------------------------
// Heterogeneous graph sample — a representative subgraph used to visually
// demonstrate Commenter -> Video -> Channel -> Topic pathways. The full
// research graph (24,000+ nodes) is summarized; this sample keeps the
// interactive visualization legible.
// ----------------------------------------------------------------------------

function dominantTopics(channel, n = 2) {
  return Object.entries(channel.topicProfile)
    .sort((a, b) => b[1] - a[1])
    .slice(0, n)
    .map(([id]) => id)
}

// Videos: 4 per channel, tagged with a plausible topic
const VIDEO_TITLES = {
  music: ['New Single Release', 'Live Music Session', 'Artist Interview', 'Album Reaction'],
  talent: ['Grand Finale Highlights', 'Audition Round Clip', 'Judges Reaction', 'Contestant Spotlight'],
  entertainment: ['Behind the Scenes', 'Celebrity Chat', 'Award Night Recap', 'Exclusive Preview'],
  news: ['Evening Bulletin', 'Breaking Update', 'Special Report', 'Weekly Roundup'],
  lifestyle: ['Style Segment', 'Weekend Vlog', 'Food & Travel Feature', 'Home Special'],
}

export function buildHeteroGraph() {
  const nodes = []
  const links = []

  TOPICS.forEach((t) => nodes.push({ id: `topic:${t.id}`, type: 'topic', label: t.name, ref: t.id }))
  CHANNELS.forEach((c) =>
    nodes.push({ id: `channel:${c.id}`, type: 'channel', label: c.name, ref: c.id, size: c.scale })
  )

  const videosByChannel = {}
  CHANNELS.forEach((c) => {
    const topics = dominantTopics(c, 3)
    const vids = []
    for (let i = 0; i < 4; i++) {
      const topicId = topics[i % topics.length]
      const titlePool = VIDEO_TITLES[topicId]
      const title = titlePool[i % titlePool.length]
      const vId = `video:${c.id}:${i}`
      nodes.push({ id: vId, type: 'video', label: title, ref: vId, channelId: c.id, topicId })
      links.push({ source: vId, target: `channel:${c.id}`, kind: 'video-channel' })
      links.push({ source: vId, target: `topic:${topicId}`, kind: 'video-topic' })
      vids.push(vId)
    }
    videosByChannel[c.id] = vids
  })

  // Bridge commenters: for each meaningful bridge, create a handful of shared
  // commenters who each comment on a video from BOTH channels — the visual
  // proof of an indirect cross-channel pathway.
  let commenterSeq = 1
  const strongBridges = [...BRIDGES].sort((a, b) => b.bridgeScore - a.bridgeScore).slice(0, 8)
  strongBridges.forEach((br) => {
    const count = br.bridgeScore >= 0.8 ? 5 : br.bridgeScore >= 0.6 ? 3 : 2
    for (let i = 0; i < count; i++) {
      const cid = `commenter:${String(commenterSeq).padStart(3, '0')}`
      commenterSeq++
      const vA = videosByChannel[br.source][i % videosByChannel[br.source].length]
      const vB = videosByChannel[br.target][i % videosByChannel[br.target].length]
      nodes.push({
        id: cid,
        type: 'commenter',
        label: `Commenter ${cid.split(':')[1]}`,
        ref: cid,
        bridges: [br.source, br.target],
      })
      links.push({ source: cid, target: vA, kind: 'comment' })
      links.push({ source: cid, target: vB, kind: 'comment' })
    }
  })

  // Single-channel commenters for realism (not part of any bridge)
  CHANNELS.forEach((c) => {
    const count = 3
    for (let i = 0; i < count; i++) {
      const cid = `commenter:${String(commenterSeq).padStart(3, '0')}`
      commenterSeq++
      const v = videosByChannel[c.id][i % videosByChannel[c.id].length]
      nodes.push({ id: cid, type: 'commenter', label: `Commenter ${cid.split(':')[1]}`, ref: cid, bridges: [c.id] })
      links.push({ source: cid, target: v, kind: 'comment' })
    }
  })

  return { nodes, links }
}

// ----------------------------------------------------------------------------
// Research pipeline steps (shared by Overview strip + Methodology page)
// ----------------------------------------------------------------------------
export const PIPELINE_STEPS = [
  { title: 'YouTube Data Collection', detail: 'Channels, videos & comments' },
  { title: 'Privacy-Aware Preprocessing', detail: 'Identifiers anonymized / hashed' },
  { title: 'Heterogeneous Graph Construction', detail: 'Commenter–Video–Channel–Topic network' },
  { title: 'Graph Representation Learning', detail: 'Node embeddings in relationship space' },
  { title: 'Personalized Diffusion', detail: 'Personalized PageRank + topic similarity + confidence' },
  { title: 'Audience Bridge Score', detail: 'Confidence-aware fused signal' },
  { title: 'Rank Potential Bridges', detail: 'Cross-channel growth intelligence' },
]

export const KPI_SUMMARY = {
  channelsAnalysed: 16,
  channelsAnalysedNote: 'Media portfolio channels',
  graphNodes: '24,000+',
  graphNodesNote: 'Commenters, videos, channels and topics',
  strongestBridge: { pair: 'eTunes ↔ Dream Star', score: 0.88 },
  dataConfidence: 'High',
  dataConfidenceNote: 'Based on available commenter evidence',
}
