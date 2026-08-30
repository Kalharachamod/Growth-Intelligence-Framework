// ============================================================================
// DemandGap AI — Mock Research Data (Component 2)
// ----------------------------------------------------------------------------
// Single source of truth for this component's mock dataset. A future
// backend (real comment mining + BERTopic + divergence computation) can
// replace this file field-for-field without touching component code.
// ============================================================================

// Same six example channels used across the research portfolio (colors kept
// consistent with the AudienceBridge AI component so a channel always reads
// the same accent everywhere).
export const CHANNELS = [
  {
    id: 'tv-derana',
    name: 'TV Derana',
    category: 'News',
    color: '#5ad4ff',
    subscribersLabel: '1.2M',
    videosAnalysed: 120,
    commentsAnalysed: 9840,
    demandComments: 2150,
    topicsDetected: 8,
    status: 'Strong Existing Coverage',
  },
  {
    id: 'ada-derana',
    name: 'Ada Derana',
    category: 'News',
    color: '#3feee0',
    subscribersLabel: '2.1M',
    videosAnalysed: 110,
    commentsAnalysed: 6270,
    demandComments: 1480,
    topicsDetected: 8,
    status: 'Strong Existing Coverage',
  },
  {
    id: 'etunes',
    name: 'eTunes',
    category: 'Music & Entertainment',
    color: '#a78bfa',
    subscribersLabel: '890K',
    videosAnalysed: 140,
    commentsAnalysed: 21_600,
    demandComments: 6340,
    topicsDetected: 8,
    status: 'Well-Matched Portfolio',
  },
  {
    id: 'dream-star',
    name: 'Dream Star',
    category: 'Talent Show / Entertainment',
    color: '#ff8fd8',
    subscribersLabel: '640K',
    videosAnalysed: 130,
    commentsAnalysed: 24_850,
    demandComments: 7120,
    topicsDetected: 9,
    status: 'Growth Opportunity',
  },
  {
    id: 'fm-derana',
    name: 'FM Derana',
    category: 'Music & Lifestyle Radio',
    color: '#ffcc66',
    subscribersLabel: '410K',
    videosAnalysed: 115,
    commentsAnalysed: 8460,
    demandComments: 2390,
    topicsDetected: 8,
    status: 'Growth Opportunity',
  },
  {
    id: 'aruna-lk',
    name: 'Aruna.lk',
    category: 'Entertainment & Lifestyle',
    color: '#7df9e6',
    subscribersLabel: '164K',
    videosAnalysed: 125,
    commentsAnalysed: 5180,
    demandComments: 1890,
    topicsDetected: 9,
    status: 'Growth Opportunity',
  },
]

export const channelById = Object.fromEntries(CHANNELS.map((c) => [c.id, c]))

// 8 shared macro topics (sum to 100% of each channel's demand / supply
// profile) plus one cross-cutting fine-grained topic ("Behind the Scenes")
// that BERTopic discovered as a distinct niche cluster for some channels —
// it isn't part of the macro 100% partition, it's an additional signal.
export const TOPICS = [
  { id: 'news', name: 'News', icon: '📰', color: '#7f8cab' },
  { id: 'entertainment', name: 'Entertainment', icon: '🎬', color: '#ff8fd8' },
  { id: 'music', name: 'Music', icon: '🎵', color: '#5ad4ff' },
  { id: 'drama', name: 'Drama', icon: '🎭', color: '#a78bfa' },
  { id: 'lifestyle', name: 'Lifestyle', icon: '🌟', color: '#ffcc66' },
  { id: 'sports', name: 'Sports', icon: '⚽', color: '#3feee0' },
  { id: 'education', name: 'Education', icon: '📚', color: '#7df9e6' },
  { id: 'technology', name: 'Technology', icon: '💻', color: '#5ad4ff' },
  { id: 'behind-the-scenes', name: 'Behind the Scenes', icon: '🎥', color: '#f2a65a' },
]

export const topicById = Object.fromEntries(TOPICS.map((t) => [t.id, t]))
const MACRO_TOPIC_IDS = TOPICS.filter((t) => t.id !== 'behind-the-scenes').map((t) => t.id)
export const MEAN_SHARE = 100 / MACRO_TOPIC_IDS.length // ~12.5 — the "high vs low" quadrant threshold

function round1(n) {
  return Math.round(n * 10) / 10
}

function estimateDivergence(demand, supply) {
  const gap = Math.abs(demand - supply)
  const js = Math.min(0.58, 0.04 + gap * 0.026)
  const wasserstein = Math.min(0.5, js * 0.8)
  return { js: round1(js * 100) / 100, wasserstein: round1(wasserstein * 100) / 100 }
}

export function confidenceFromEvidence(evidence) {
  if (evidence >= 600) return 'High'
  if (evidence >= 200) return 'Medium'
  return 'Low'
}

// demand%/supply% across the 8 macro topics — each row sums to 100.
// Order matches MACRO_TOPIC_IDS: news, entertainment, music, drama,
// lifestyle, sports, education, technology.
const MACRO_PROFILES = {
  'tv-derana': {
    demand: [58, 8, 3, 4, 6, 12, 6, 3],
    supply: [72, 5, 2, 2, 3, 10, 4, 2],
  },
  'ada-derana': {
    demand: [55, 9, 4, 5, 7, 10, 7, 3],
    supply: [68, 6, 3, 3, 4, 9, 5, 2],
  },
  etunes: {
    demand: [3, 22, 34, 10, 9, 4, 5, 13],
    supply: [2, 18, 46, 8, 5, 3, 4, 14],
  },
  'dream-star': {
    demand: [2, 26, 21, 19, 12, 5, 6, 9],
    supply: [1, 24, 19, 30, 5, 4, 5, 12],
  },
  'fm-derana': {
    demand: [8, 14, 30, 8, 22, 6, 7, 5],
    supply: [10, 10, 38, 6, 13, 8, 9, 6],
  },
  'aruna-lk': {
    demand: [4, 27, 13, 11, 18.4, 6, 7.6, 13],
    supply: [5, 35, 16, 14, 6.2, 4, 5.8, 14],
  },
}

// The dominant language / intent driving demand for each row — used by
// Gap Explorer's language & intent filters. Kept as simple per-channel
// defaults with a couple of topic-level overrides for texture.
const CHANNEL_LANGUAGE = {
  'tv-derana': 'Sinhala',
  'ada-derana': 'Sinhala',
  etunes: 'Tanglish',
  'dream-star': 'Tanglish',
  'fm-derana': 'English',
  'aruna-lk': 'Sinhala',
}

function rowLanguage(channelId, topicId) {
  if (topicId === 'technology') return 'English'
  return CHANNEL_LANGUAGE[channelId]
}

function rowIntent(gap) {
  return gap >= 8 ? 'Content Request' : gap >= 3 ? 'Question' : 'Content Request'
}

// Extra fine-grained "Behind the Scenes" signals, independent of the macro
// 100% partition — discovered as a standalone niche cluster for a few
// channels rather than forced into every channel's profile.
const BEHIND_THE_SCENES_EXTRA = [
  { channelId: 'dream-star', demand: 14.7, supply: 5.1, js: 0.37, wasserstein: 0.29, confidence: 'High', evidence: 1046 },
  { channelId: 'aruna-lk', demand: 12.8, supply: 4.9, js: 0.33, wasserstein: 0.27, confidence: 'Medium', evidence: 241 },
  { channelId: 'etunes', demand: 9.4, supply: 3.6, js: 0.29, wasserstein: 0.23, confidence: 'Medium', evidence: 318 },
]

function buildSignals() {
  const rows = []

  CHANNELS.forEach((channel) => {
    const profile = MACRO_PROFILES[channel.id]
    MACRO_TOPIC_IDS.forEach((topicId, i) => {
      const demand = profile.demand[i]
      const supply = profile.supply[i]
      const gap = round1(demand - supply)
      const evidence = Math.round((channel.demandComments * demand) / 100)
      const { js, wasserstein } = estimateDivergence(demand, supply)
      rows.push({
        channelId: channel.id,
        topicId,
        demand: round1(demand),
        supply: round1(supply),
        gap,
        js,
        wasserstein,
        evidence,
        confidence: confidenceFromEvidence(evidence),
        language: rowLanguage(channel.id, topicId),
        intent: rowIntent(gap),
        demandQuadrant: demand >= MEAN_SHARE ? 'high' : 'low',
        supplyQuadrant: supply >= MEAN_SHARE ? 'high' : 'low',
      })
    })
  })

  // The two canonical worked examples threaded through the whole spec —
  // pinned to their exact published figures rather than the generic formula.
  const arunaLifestyle = rows.find((r) => r.channelId === 'aruna-lk' && r.topicId === 'lifestyle')
  Object.assign(arunaLifestyle, { js: 0.41, wasserstein: 0.36, evidence: 1284, confidence: 'High' })

  BEHIND_THE_SCENES_EXTRA.forEach((extra) => {
    const gap = round1(extra.demand - extra.supply)
    rows.push({
      channelId: extra.channelId,
      topicId: 'behind-the-scenes',
      demand: extra.demand,
      supply: extra.supply,
      gap,
      js: extra.js,
      wasserstein: extra.wasserstein,
      evidence: extra.evidence,
      confidence: extra.confidence,
      language: rowLanguage(extra.channelId, 'behind-the-scenes'),
      intent: 'Content Request',
      demandQuadrant: extra.demand >= MEAN_SHARE ? 'high' : 'low',
      supplyQuadrant: extra.supply >= MEAN_SHARE ? 'high' : 'low',
    })
  })

  return rows
}

// Every (channel, topic) demand-vs-supply signal in the study. This is the
// one dataset every page reads from — Overview's top opportunities, Gap
// Explorer's matrix + scatter, Channel Analysis, Topic Analysis, and the
// Gap Detail panel all filter/sort this same list.
export const TOPIC_SIGNALS = buildSignals()

export function signalsForChannel(channelId) {
  return TOPIC_SIGNALS.filter((s) => s.channelId === channelId).sort((a, b) => b.gap - a.gap)
}

export function signalsForTopic(topicId) {
  return TOPIC_SIGNALS.filter((s) => s.topicId === topicId).sort((a, b) => b.gap - a.gap)
}

export const RANKED_OPPORTUNITIES = [...TOPIC_SIGNALS].sort((a, b) => b.gap - a.gap)

// Portfolio-wide average demand/supply per macro topic — drives the
// Overview "Audience Demand vs Content Supply" comparison chart.
export const AGGREGATE_TOPIC_PROFILE = MACRO_TOPIC_IDS.map((topicId) => {
  const rows = TOPIC_SIGNALS.filter((s) => s.topicId === topicId)
  const demand = rows.reduce((sum, r) => sum + r.demand, 0) / rows.length
  const supply = rows.reduce((sum, r) => sum + r.supply, 0) / rows.length
  return {
    topicId,
    name: topicById[topicId].name,
    demand: round1(demand),
    supply: round1(supply),
    gap: round1(demand - supply),
  }
}).sort((a, b) => b.gap - a.gap)

export function topicAggregate(topicId) {
  const profile = AGGREGATE_TOPIC_PROFILE.find((p) => p.topicId === topicId)
  const rows = signalsForTopic(topicId)
  const evidence = rows.reduce((sum, r) => sum + r.evidence, 0)
  const js = rows.reduce((sum, r) => sum + r.js, 0) / rows.length
  const wasserstein = rows.reduce((sum, r) => sum + r.wasserstein, 0) / rows.length
  return { ...profile, evidence, js: round1(js * 100) / 100, wasserstein: round1(wasserstein * 100) / 100, confidence: confidenceFromEvidence(evidence), rows }
}

export const LANGUAGES_BY_CHANNEL = {
  'tv-derana': [
    { language: 'Sinhala', pct: 71 },
    { language: 'English', pct: 22 },
    { language: 'Tanglish', pct: 7 },
  ],
  'ada-derana': [
    { language: 'Sinhala', pct: 68 },
    { language: 'English', pct: 26 },
    { language: 'Tanglish', pct: 6 },
  ],
  etunes: [
    { language: 'Tanglish', pct: 41 },
    { language: 'Sinhala', pct: 35 },
    { language: 'English', pct: 24 },
  ],
  'dream-star': [
    { language: 'Tanglish', pct: 44 },
    { language: 'Sinhala', pct: 38 },
    { language: 'English', pct: 18 },
  ],
  'fm-derana': [
    { language: 'English', pct: 46 },
    { language: 'Sinhala', pct: 37 },
    { language: 'Tanglish', pct: 17 },
  ],
  'aruna-lk': [
    { language: 'Sinhala', pct: 58 },
    { language: 'Tanglish', pct: 27 },
    { language: 'English', pct: 15 },
  ],
}

export const PERIOD_OPTIONS = [
  { id: 'all', label: 'Custom (All Evidence)', multiplier: 1 },
  { id: '3m', label: 'Last 3 Months', multiplier: 0.35 },
  { id: '6m', label: 'Last 6 Months', multiplier: 0.65 },
]

export function periodAdjustedEvidence(evidence, periodId) {
  const period = PERIOD_OPTIONS.find((p) => p.id === periodId) ?? PERIOD_OPTIONS[0]
  const adjusted = Math.max(1, Math.round(evidence * period.multiplier))
  return { evidence: adjusted, confidence: confidenceFromEvidence(adjusted) }
}

export function quadrantLabel(row) {
  if (row.demandQuadrant === 'high' && row.supplyQuadrant === 'low') return 'Potential Opportunity'
  if (row.demandQuadrant === 'high' && row.supplyQuadrant === 'high') return 'Strong Existing Coverage'
  if (row.demandQuadrant === 'low' && row.supplyQuadrant === 'low') return 'Low Priority'
  return 'Potential Oversupply'
}

// ----------------------------------------------------------------------------
// Comment-intent & language mock evidence (Demand Analysis + Research Evidence)
// ----------------------------------------------------------------------------
export const INTENT_DISTRIBUTION = [
  { intent: 'Content Request', pct: 22, color: '#3feee0' },
  { intent: 'Question', pct: 15, color: '#5ad4ff' },
  { intent: 'Praise', pct: 31, color: '#a78bfa' },
  { intent: 'Complaint', pct: 9, color: '#ff8fd8' },
  { intent: 'Noise / Other', pct: 23, color: '#7f8cab' },
]

export const LANGUAGE_DISTRIBUTION = [
  { language: 'Sinhala', pct: 54, color: '#5ad4ff' },
  { language: 'English', pct: 31, color: '#a78bfa' },
  { language: 'Tanglish / Code-mixed', pct: 15, color: '#3feee0' },
]

export const VALIDATION_SUMMARY = {
  annotatedSample: 500,
  annotators: 2,
  cohensKappa: 0.82,
  status: 'Prototype / illustrative value — not a validated production result',
}

export const INTENT_VALIDATION_TABLE = [
  { intent: 'Content Request', annotated: 118, classifier: 109, agreement: 0.86 },
  { intent: 'Question', annotated: 82, classifier: 88, agreement: 0.79 },
  { intent: 'Complaint', annotated: 46, classifier: 41, agreement: 0.81 },
  { intent: 'Praise', annotated: 156, classifier: 162, agreement: 0.88 },
  { intent: 'Noise / Other', annotated: 98, classifier: 100, agreement: 0.91 },
]

// Anonymized example comment snippets — illustrative only, no real user data.
export const DEMAND_COMMENT_SNIPPETS = {
  lifestyle: [
    'Can you make more videos about home & lifestyle content?',
    'Please cover more day-in-the-life / vlog style episodes.',
    "Why don't you upload more lifestyle segments like the one last month?",
  ],
  'behind-the-scenes': [
    'Would love to see how the show is actually filmed!',
    'Please post more behind-the-scenes clips from rehearsals.',
    'Can we get a backstage tour video sometime?',
  ],
  music: [
    'Please upload the full unedited version of this song.',
    'Can you feature more new/independent artists?',
    'When is the next music video coming out?',
  ],
  default: [
    'Please make more content like this!',
    'Can you cover this topic in more detail next time?',
    'Would be great to see a follow-up video on this.',
  ],
}

export function snippetsFor(topicId) {
  return DEMAND_COMMENT_SNIPPETS[topicId] ?? DEMAND_COMMENT_SNIPPETS.default
}

// Representative supply-side video clusters shown as "what the channel
// already publishes" evidence in the Gap Detail panel.
export function supplyClustersFor(channelId, topicId) {
  const channel = channelById[channelId]
  const topic = topicById[topicId]
  return [
    `${channel.name} — recent ${topic.name.toLowerCase()} uploads (sampled)`,
    `${channel.name} — ${topic.name.toLowerCase()} playlist / recurring segment`,
    `${channel.name} — related cross-promoted content`,
  ]
}

// ----------------------------------------------------------------------------
// Pipeline / methodology step data
// ----------------------------------------------------------------------------
export const DEMAND_PIPELINE_STEPS = [
  {
    title: 'Comment Collection',
    detail: 'YouTube public comments',
    explanation: 'Public comments are collected per channel and video via the YouTube Data API — no private or account-level data is accessed.',
  },
  {
    title: 'Language & Text Preprocessing',
    detail: 'Sinhala • English • Tanglish',
    explanation: 'Comments arrive in Sinhala script, English, and Sinhala-English code-mixed ("Tanglish") text — each is normalized before any modelling step.',
  },
  {
    title: 'Noise Filtering',
    detail: 'Spam • emoji-only • irrelevant comments',
    explanation: 'Spam, emoji-only reactions, and off-topic comments are removed so they cannot dilute the demand signal.',
  },
  {
    title: 'Intent Classification',
    detail: 'Request • Question • Complaint • Praise • Noise',
    explanation: 'Every remaining comment is classified into an intent category — only some of these categories represent audience demand.',
  },
  {
    title: 'Validation',
    detail: "Manual annotation • Cohen's Kappa",
    explanation: "A manually annotated sample is compared against the classifier's labels to quantify agreement using Cohen's Kappa.",
  },
  {
    title: 'Demand-Relevant Comments',
    detail: 'Requests + relevant questions',
    explanation: 'Only content requests and relevant questions are carried forward as audience-demand evidence — praise, complaints and noise are excluded.',
  },
  {
    title: 'Topic Modelling',
    detail: 'BERTopic',
    explanation: 'Demand-relevant comments are clustered into topics with BERTopic, producing a topic-level distribution of what audiences are asking for.',
  },
  {
    title: 'Demand Distribution',
    detail: 'Topic-level audience demand',
    explanation: "The final output of this pipeline: a per-channel, per-topic audience-demand percentage — the input to the demand-supply gap analysis.",
  },
]

export const METHODOLOGY_STEPS = [
  {
    title: 'Data Collection',
    items: [{ title: 'YouTube Data API' }, { title: 'Channels + Videos + Comments' }],
    why: 'Establishes the raw, channel-scoped dataset that every downstream signal is derived from.',
  },
  {
    title: 'Text Preprocessing',
    items: [{ title: 'Sinhala + English + Tanglish' }, { title: 'Normalized Comments' }],
    why: 'The audience writes in three scripts/registers — normalization is required before any language model can process it consistently.',
  },
  {
    title: 'Noise Filtering',
    items: [{ title: 'Spam + Emoji-only + Irrelevant' }, { title: 'Clean Comment Set' }],
    why: 'Not every comment is meaningful signal — filtering noise keeps the demand distribution from being diluted or skewed.',
  },
  {
    title: 'Intent Classification',
    items: [{ title: 'Weak Supervision / LLM Pseudo-Labelling' }, { title: 'Intent Categories' }],
    why: 'Only some intents (requests, relevant questions) represent audience demand — praise or complaints do not indicate a content gap.',
  },
  {
    title: 'Validation',
    items: [{ title: 'Manual Annotation' }, { title: "Cohen's Kappa" }],
    why: 'Automated intent labels need a human-annotated reference sample to quantify how trustworthy the classification actually is.',
  },
  {
    title: 'Topic Modelling',
    items: [{ title: 'BERTopic' }, { title: 'Demand Topics + Supply Topics' }],
    why: 'Groups both demand-relevant comments and published video metadata into comparable topic distributions.',
  },
  {
    title: 'Divergence Analysis',
    items: [{ title: 'Jensen-Shannon Divergence' }, { title: '+ Wasserstein Distance' }, { title: 'Demand-Supply Gap', accent: 'violet' }],
    why: 'Raw percentage differences can be misleading — formal divergence measures quantify the mismatch between full distributions.',
  },
  {
    title: 'Opportunity Ranking',
    items: [{ title: 'Gap Magnitude' }, { title: '+ Evidence' }, { title: '+ Confidence' }, { title: 'Ranked Content Opportunities', accent: 'violet' }],
    why: 'A large gap backed by little evidence is less actionable than a smaller, well-evidenced one — ranking blends both.',
  },
]

export const KPI_SUMMARY = {
  channelsAnalysed: 18,
  topicClusters: 47,
  topicClustersNote: 'Raw BERTopic clusters, grouped into readable macro-topics for reporting',
  dataConfidence: 'High',
}
