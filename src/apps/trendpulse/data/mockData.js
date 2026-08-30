// ============================================================================
// TrendPulse AI — Mock Research Data (Component 4)
// ----------------------------------------------------------------------------
// Emerging Topic Momentum Detection.
//
// Single source of truth for this component's mock dataset. A future backend
// (BigQuery topic time-series + hierarchical pooling + Bayesian Online
// Changepoint Detection + momentum scoring) can replace this file
// field-for-field without touching any page component.
//
// IMPORTANT: every value here is illustrative mock data for a prototype
// demonstration. Nothing in this file is a real experimental result.
// ============================================================================

function rng(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}
const round1 = (n) => Math.round(n * 10) / 10
const round2 = (n) => Math.round(n * 100) / 100
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n))
const mean = (arr) => (arr.length ? arr.reduce((a, b) => a + b, 0) / arr.length : 0)

// 16 fortnightly observation periods (topic prevalence is aggregated per
// period, not per video, so sparse channels still yield a usable series).
export const DATES = [
  '2026-01-24', '2026-02-07', '2026-02-21', '2026-03-07', '2026-03-21', '2026-04-04',
  '2026-04-18', '2026-05-02', '2026-05-16', '2026-05-30', '2026-06-13', '2026-06-27',
  '2026-07-11', '2026-07-25', '2026-08-08', '2026-08-22',
]
export const TIME_PERIOD_LABEL = `${DATES[0]} – ${DATES[DATES.length - 1]}`

// ----------------------------------------------------------------------------
// 18 channels — the same owned media organization used across the research
// portfolio. The framework targets the smaller / sparser channels, where a
// naive percentage threshold is least reliable.
// ----------------------------------------------------------------------------
export const CHANNELS = [
  { id: 'tv-derana',       name: 'TV Derana',          category: 'Flagship Broadcast',     color: '#5ad4ff', subscribers: 1_240_000, subscribersLabel: '1.24M', videosAnalysed: 1420, tier: 'Large' },
  { id: 'ada-derana',      name: 'Ada Derana',         category: 'News',                   color: '#3feee0', subscribers: 2_090_000, subscribersLabel: '2.09M', videosAnalysed: 1360, tier: 'Large' },
  { id: 'derana-english',  name: 'Derana English',     category: 'News',                   color: '#a78bfa', subscribers: 218_000,   subscribersLabel: '218K',  videosAnalysed: 720,  tier: 'Small' },
  { id: 'ada-derana-biz',  name: 'Ada Derana Biz',     category: 'Business News',          color: '#7df9e6', subscribers: 121_000,   subscribersLabel: '121K',  videosAnalysed: 540,  tier: 'Small' },
  { id: 'etunes',          name: 'eTunes',             category: 'Music',                  color: '#ffcc66', subscribers: 892_000,   subscribersLabel: '892K',  videosAnalysed: 1180, tier: 'Mid' },
  { id: 'etunes-live',     name: 'eTunes Live',        category: 'Music · Live',           color: '#ff8fd8', subscribers: 241_000,   subscribersLabel: '241K',  videosAnalysed: 610,  tier: 'Small' },
  { id: 'etunes-classics', name: 'eTunes Classics',    category: 'Music',                  color: '#22c3ff', subscribers: 74_000,    subscribersLabel: '74K',   videosAnalysed: 430,  tier: 'Small' },
  { id: 'dream-star',      name: 'Dream Star',         category: 'Talent / Entertainment', color: '#14d6c8', subscribers: 640_000,   subscribersLabel: '640K',  videosAnalysed: 980,  tier: 'Mid' },
  { id: 'dream-star-jr',   name: 'Dream Star Juniors', category: 'Entertainment',          color: '#8b5cf6', subscribers: 182_000,   subscribersLabel: '182K',  videosAnalysed: 470,  tier: 'Small' },
  { id: 'fm-derana',       name: 'FM Derana',          category: 'Music · Radio',          color: '#5ad4ff', subscribers: 410_000,   subscribersLabel: '410K',  videosAnalysed: 860,  tier: 'Mid' },
  { id: 'fm-derana-live',  name: 'FM Derana Live',     category: 'Live',                   color: '#3feee0', subscribers: 149_000,   subscribersLabel: '149K',  videosAnalysed: 390,  tier: 'Small' },
  { id: 'aruna-lk',        name: 'Aruna.lk',           category: 'Entertainment & Lifestyle', color: '#a78bfa', subscribers: 164_000, subscribersLabel: '164K', videosAnalysed: 560, tier: 'Small' },
  { id: 'aruna-music',     name: 'Aruna Music',        category: 'Music',                  color: '#7df9e6', subscribers: 95_000,    subscribersLabel: '95K',   videosAnalysed: 400,  tier: 'Small' },
  { id: 'aruna-vlogs',     name: 'Aruna Vlogs',        category: 'Lifestyle',              color: '#ffcc66', subscribers: 61_000,    subscribersLabel: '61K',   videosAnalysed: 320,  tier: 'Small' },
  { id: 'derana-sports',   name: 'Derana Sports',      category: 'Sports',                 color: '#ff8fd8', subscribers: 312_000,   subscribersLabel: '312K',  videosAnalysed: 690,  tier: 'Small' },
  { id: 'derana-drama',    name: 'Derana Drama',       category: 'Drama',                  color: '#22c3ff', subscribers: 543_000,   subscribersLabel: '543K',  videosAnalysed: 900,  tier: 'Mid' },
  { id: 'derana-macro',    name: 'Derana Macro',       category: 'Talk Show',              color: '#14d6c8', subscribers: 128_000,   subscribersLabel: '128K',  videosAnalysed: 360,  tier: 'Small' },
  { id: 'derana-digital',  name: 'Derana Digital',     category: 'Entertainment',          color: '#8b5cf6', subscribers: 88_000,    subscribersLabel: '88K',   videosAnalysed: 300,  tier: 'Small' },
]
export const channelById = Object.fromEntries(CHANNELS.map((c) => [c.id, c]))
export const TOTAL_VIDEOS_ANALYSED = CHANNELS.reduce((s, c) => s + c.videosAnalysed, 0)

// ----------------------------------------------------------------------------
// Topic vocabulary (dynamic-topic-model clusters, grouped to readable names).
// ----------------------------------------------------------------------------
export const TOPIC_TYPES = [
  { id: 'lifestyle',         name: 'Lifestyle',         icon: '🌟', color: '#ffcc66' },
  { id: 'entertainment',     name: 'Entertainment',     icon: '🎬', color: '#ff8fd8' },
  { id: 'music',             name: 'Music',             icon: '🎵', color: '#5ad4ff' },
  { id: 'drama',             name: 'Drama',             icon: '🎭', color: '#a78bfa' },
  { id: 'sports',            name: 'Sports',            icon: '⚽', color: '#3feee0' },
  { id: 'news',              name: 'News',              icon: '📰', color: '#7f8cab' },
  { id: 'education',         name: 'Education',         icon: '📚', color: '#7df9e6' },
  { id: 'behind-the-scenes', name: 'Behind the Scenes', icon: '🎥', color: '#f2a65a' },
  { id: 'comedy',            name: 'Comedy',            icon: '😂', color: '#f6c177' },
  { id: 'talk-show',         name: 'Talk Show',         icon: '🎙️', color: '#c4a7e7' },
]
export const topicTypeById = Object.fromEntries(TOPIC_TYPES.map((t) => [t.id, t]))

export const STATUS = {
  EMERGING: 'Emerging',
  STABLE: 'Stable',
  DECLINING: 'Declining',
  INSUFFICIENT: 'Insufficient Evidence',
}

function movingAvg(arr, w = 3) {
  return arr.map((_, i) => {
    const s = Math.max(0, i - Math.floor(w / 2))
    const e = Math.min(arr.length, i + Math.ceil(w / 2))
    return round1(mean(arr.slice(s, e)))
  })
}

function confidenceFrom(evidence, cpProb, status) {
  if (status === STATUS.INSUFFICIENT) return 'Low'
  let score = 0
  score += evidence >= 130 ? 2 : evidence >= 45 ? 1 : 0
  score += cpProb >= 0.8 ? 2 : cpProb >= 0.6 ? 1 : 0
  if (score >= 4) return 'High'
  if (score >= 2) return 'Medium'
  return 'Low'
}

function trendLabelFor(status, momentumScore) {
  if (status === STATUS.EMERGING) return momentumScore >= 0.8 ? '↑ Strong' : '↑ Moderate'
  if (status === STATUS.DECLINING) return '↓ Declining'
  if (status === STATUS.INSUFFICIENT) return '· Sparse'
  return '→ Stable'
}

// Momentum score (0–1): post-change trajectory + change magnitude + persistence.
export function rankScore(s) {
  return s.momentumScore * 0.5 + s.changepointProb * 0.3 + Math.min(1, s.evidence / 220) * 0.2
}

// ----------------------------------------------------------------------------
// Canonical worked examples threaded verbatim through the research brief.
// ----------------------------------------------------------------------------
const PINNED = {
  'aruna-lk__lifestyle': {
    curve: [7.4, 6.9, 7.6, 7.1, 6.8, 7.3, 6.9, 6.5, 6.1, 6.0, 6.0, 6.3, 6.3, 13.1, 16.1, 18.4],
    cpIdx: 13,
    changeDate: '2026-07-18',
    status: STATUS.EMERGING,
    momentumScore: 0.87,
    changepointProb: 0.91,
    historicalBaseline: 7.1,
    currentPrevalence: 18.4,
    preChangePeriod: 6.2,
    postChangePeriod: 15.8,
    momentumPP: 9.6,
    evidence: 148,
    confidence: 'High',
    trendLabel: '↑ Strong',
  },
  'dream-star__behind-the-scenes': {
    curve: [9.1, 8.7, 9.4, 8.9, 9.2, 8.6, 9.0, 9.3, 8.8, 9.1, 8.9, 9.5, 9.2, 12.8, 15.1, 16.9],
    cpIdx: 13,
    changeDate: '2026-07-25',
    status: STATUS.EMERGING,
    momentumScore: 0.79,
    changepointProb: 0.84,
    historicalBaseline: 9.0,
    currentPrevalence: 16.9,
    preChangePeriod: 9.3,
    postChangePeriod: 14.9,
    momentumPP: 5.6,
    evidence: 132,
    confidence: 'High',
    trendLabel: '↑ Moderate',
  },
}

function buildGeneratedSignal(channel, topicId, r) {
  const roll = r()
  let status
  if (roll < 0.2) status = STATUS.EMERGING
  else if (roll < 0.33) status = STATUS.DECLINING
  else if (roll < 0.9) status = STATUS.STABLE
  else status = STATUS.INSUFFICIENT

  const sparse = status === STATUS.INSUFFICIENT
  const base = sparse ? 1.6 + r() * 2.6 : 3 + r() * 13
  let cpIdx = null
  let delta = 0
  if (status === STATUS.EMERGING) {
    cpIdx = 10 + Math.floor(r() * 4)
    delta = 4 + r() * 9
  } else if (status === STATUS.DECLINING) {
    cpIdx = 9 + Math.floor(r() * 4)
    delta = -(2.5 + r() * 6)
  }

  const vals = []
  for (let i = 0; i < DATES.length; i++) {
    let level = base
    if (cpIdx != null && i >= cpIdx) {
      const ramp = Math.min(1, (i - cpIdx + 1) / 3)
      const drift = status === STATUS.EMERGING ? (i - cpIdx) * 0.28 : -(i - cpIdx) * 0.14
      level = base + delta * ramp + drift
    }
    const noiseScale = sparse ? base * 0.85 : base * 0.2
    vals.push(Math.max(0.2, round1(level + (r() - 0.5) * noiseScale)))
  }

  const currentPrevalence = vals[vals.length - 1]
  const historicalBaseline = round1(cpIdx != null ? mean(vals.slice(0, cpIdx)) : mean(vals.slice(0, 8)))
  const preChangePeriod = round1(
    cpIdx != null ? mean(vals.slice(Math.max(0, cpIdx - 3), cpIdx)) : mean(vals.slice(5, 8)),
  )
  const postChangePeriod = round1(
    cpIdx != null ? mean(vals.slice(cpIdx, cpIdx + 3)) : mean(vals.slice(-3)),
  )
  const momentumPP = round1(postChangePeriod - preChangePeriod)

  let changepointProb
  let momentumScore
  if (status === STATUS.EMERGING) {
    changepointProb = round2(clamp(0.66 + delta / 42 + r() * 0.13, 0.6, 0.95))
    momentumScore = round2(clamp(0.55 + delta / 26 + r() * 0.14, 0.55, 0.94))
  } else if (status === STATUS.DECLINING) {
    changepointProb = round2(clamp(0.52 + Math.abs(delta) / 34 + r() * 0.1, 0.5, 0.85))
    momentumScore = round2(clamp(0.1 + r() * 0.16, 0, 0.34))
  } else if (status === STATUS.STABLE) {
    changepointProb = round2(clamp(r() * 0.22, 0, 0.25))
    momentumScore = round2(clamp(0.14 + r() * 0.2, 0, 0.4))
  } else {
    changepointProb = round2(clamp(0.1 + r() * 0.28, 0, 0.42))
    momentumScore = round2(r() * 0.32)
  }

  const evidence = sparse
    ? 4 + Math.floor(r() * 11)
    : Math.round(channel.videosAnalysed * (currentPrevalence / 100) * (0.45 + r() * 0.6))
  const confidence = confidenceFrom(evidence, changepointProb, status)

  return {
    curveVals: vals,
    cpIdx,
    changeDate: cpIdx != null ? DATES[cpIdx] : null,
    status,
    momentumScore,
    changepointProb,
    historicalBaseline,
    currentPrevalence,
    preChangePeriod,
    postChangePeriod,
    momentumPP,
    evidence,
    confidence,
    trendLabel: trendLabelFor(status, momentumScore),
  }
}

function buildSignals() {
  const rows = []
  CHANNELS.forEach((channel, ci) => {
    const topicCount = 4 + (ci % 3)
    const start = ci % TOPIC_TYPES.length
    const topicIds = []
    for (let k = 0; k < topicCount; k++) topicIds.push(TOPIC_TYPES[(start + k) % TOPIC_TYPES.length].id)
    if (channel.id === 'aruna-lk' && !topicIds.includes('lifestyle')) topicIds.push('lifestyle')
    if (channel.id === 'dream-star' && !topicIds.includes('behind-the-scenes')) topicIds.push('behind-the-scenes')

    topicIds.forEach((topicId, ti) => {
      const key = `${channel.id}__${topicId}`
      const r = rng(ci * 131 + ti * 17 + 7)
      const pinned = PINNED[key]
      const s = pinned
        ? { ...pinned, curveVals: pinned.curve }
        : buildGeneratedSignal(channel, topicId, r)

      const smoothed = movingAvg(s.curveVals)
      const curve = DATES.map((date, i) => ({
        date,
        prevalence: s.curveVals[i],
        smoothed: smoothed[i],
        baseline: s.historicalBaseline,
      }))

      rows.push({
        id: key,
        channelId: channel.id,
        topicId,
        topicName: topicTypeById[topicId].name,
        topicIcon: topicTypeById[topicId].icon,
        topicColor: topicTypeById[topicId].color,
        curve,
        cpIdx: s.cpIdx,
        changeDate: s.changeDate,
        // The exact changeDate may sit between observation periods (e.g. a
        // pinned canonical date); this is the nearest on-grid period used to
        // position the vertical changepoint marker on category-axis charts.
        changeDateOnGrid: s.cpIdx != null ? DATES[s.cpIdx] : null,
        status: s.status,
        momentumScore: s.momentumScore,
        changepointProb: s.changepointProb,
        historicalBaseline: s.historicalBaseline,
        currentPrevalence: s.currentPrevalence,
        preChangePeriod: s.preChangePeriod,
        postChangePeriod: s.postChangePeriod,
        momentumPP: s.momentumPP,
        evidence: s.evidence,
        confidence: s.confidence,
        trendLabel: s.trendLabel,
      })
    })
  })
  return rows
}

// Every (channel, topic) temporal signal in the study. Every page filters /
// sorts / ranks this same list.
export const TOPIC_SIGNALS = buildSignals()
export const signalById = Object.fromEntries(TOPIC_SIGNALS.map((s) => [s.id, s]))

export function signalsForChannel(channelId) {
  return TOPIC_SIGNALS.filter((s) => s.channelId === channelId)
}
export function signalsForTopic(topicId) {
  return TOPIC_SIGNALS.filter((s) => s.topicId === topicId)
}

export const EMERGING_SIGNALS = TOPIC_SIGNALS.filter((s) => s.status === STATUS.EMERGING).sort(
  (a, b) => rankScore(b) - rankScore(a),
)
export const RANKED_SIGNALS = [...TOPIC_SIGNALS].sort((a, b) => rankScore(b) - rankScore(a))

// ----------------------------------------------------------------------------
// Overview main visualization — one representative channel (Aruna.lk) with
// several topic curves and Lifestyle highlighted around its changepoint.
// ----------------------------------------------------------------------------
export const OVERVIEW_CHANNEL_ID = 'aruna-lk'
const OVERVIEW_TOPIC_IDS = ['lifestyle', 'entertainment', 'music', 'drama', 'news']
export const OVERVIEW_SIGNALS = OVERVIEW_TOPIC_IDS
  .map((tid) => signalById[`${OVERVIEW_CHANNEL_ID}__${tid}`])
  .filter(Boolean)
const overviewLifestyle = signalById[`${OVERVIEW_CHANNEL_ID}__lifestyle`]
export const OVERVIEW_TREND_DATA = DATES.map((date, i) => {
  const row = { date, baseline: overviewLifestyle.historicalBaseline }
  OVERVIEW_SIGNALS.forEach((s) => {
    row[s.topicId] = s.curve[i].prevalence
  })
  return row
})
export const OVERVIEW_HIGHLIGHT = {
  topicId: 'lifestyle',
  topicName: 'Lifestyle',
  channelId: OVERVIEW_CHANNEL_ID,
  changeDate: overviewLifestyle.changeDate,
  changeDateOnGrid: overviewLifestyle.changeDateOnGrid,
  cpIdx: overviewLifestyle.cpIdx,
  momentumScore: overviewLifestyle.momentumScore,
  changepointProb: overviewLifestyle.changepointProb,
  confidence: overviewLifestyle.confidence,
  momentumLabel: 'High',
}

// ----------------------------------------------------------------------------
// Topic Trends — one card per topic type, representing its strongest signal
// across the portfolio (hierarchical pooling surfaces the clearest evidence).
// ----------------------------------------------------------------------------
export function momentumLabel(score) {
  return score >= 0.75 ? 'High' : score >= 0.45 ? 'Medium' : 'Low'
}
export const TOPIC_TREND_CARDS = TOPIC_TYPES.map((t) => {
  const rows = signalsForTopic(t.id)
  if (!rows.length) return null
  const best = [...rows].sort((a, b) => rankScore(b) - rankScore(a))[0]
  const emergingCount = rows.filter((r) => r.status === STATUS.EMERGING).length
  return {
    topicId: t.id,
    topicName: t.name,
    icon: t.icon,
    color: t.color,
    current: best.currentPrevalence,
    historical: best.historicalBaseline,
    momentumScore: best.momentumScore,
    momentumLabel: momentumLabel(best.momentumScore),
    changepointProb: best.changepointProb,
    status: best.status,
    displayStatus:
      best.status === STATUS.EMERGING ? 'EMERGING' : best.status === STATUS.DECLINING ? 'DECLINING' : 'STABLE',
    strongestChannelId: best.channelId,
    strongestSignalId: best.id,
    channelsTracked: rows.length,
    emergingCount,
    curve: best.curve,
    changeDate: best.changeDate,
    changeDateOnGrid: best.changeDateOnGrid,
  }
}).filter(Boolean)

// ----------------------------------------------------------------------------
// Research Evidence
// ----------------------------------------------------------------------------
export const DATASET_SUMMARY = CHANNELS.map((c) => {
  const rows = signalsForChannel(c.id)
  return {
    channelId: c.id,
    name: c.name,
    color: c.color,
    videosSampled: c.videosAnalysed,
    timePeriod: TIME_PERIOD_LABEL,
    topicsTracked: rows.length,
    observations: rows.reduce((s, r) => s + r.evidence, 0),
  }
})

export const PREVALENCE_EVIDENCE = EMERGING_SIGNALS.slice(0, 8).map((s) => ({
  id: s.id,
  topic: s.topicName,
  channel: channelById[s.channelId].name,
  pre: s.historicalBaseline,
  post: s.currentPrevalence,
  change: round1(s.currentPrevalence - s.historicalBaseline),
  changepointProb: s.changepointProb,
  confidence: s.confidence,
}))

export const NAIVE_VS_PROPOSED = {
  naive: {
    rule: 'If topic prevalence increases by 20%, flag it as emerging.',
    problems: [
      'Small channels have sparse observations — one unusual video can swing prevalence by tens of percent.',
      'Topic frequencies fluctuate naturally; a 20% jump is often within normal noise.',
      'Channels have different baselines, so a fixed threshold is not comparable across the portfolio.',
      'Topics with very few observations produce unstable, high-variance percentages.',
    ],
  },
  proposed: {
    approach: 'Hierarchical temporal modelling + Bayesian Online Changepoint Detection',
    benefits: [
      'Compares observed behaviour against a modelled baseline instead of a raw percentage.',
      'Hierarchical pooling borrows strength from the portfolio to stabilize sparse channels.',
      'Changepoint probability quantifies whether the topic-generating process actually changed.',
      'Momentum and confidence separate a sustained structural shift from an isolated spike.',
    ],
  },
}

// ----------------------------------------------------------------------------
// Methodology pipeline — 9 stages, each with a short "Why?".
// ----------------------------------------------------------------------------
export const METHODOLOGY_STEPS = [
  {
    title: 'Data Collection',
    items: [{ title: 'YouTube Data API' }, { title: 'Time-ordered video metadata' }],
    why: 'Momentum is a temporal property — every downstream step needs videos ordered correctly in time, not just counted.',
  },
  {
    title: 'Topic Modelling',
    items: [{ title: 'Titles / descriptions / content features' }, { title: 'Topic assignments', accent: 'amber' }],
    why: 'Raw text is not comparable over time — assigning each video to a topic turns free text into a countable, trackable quantity.',
  },
  {
    title: 'Temporal Aggregation',
    items: [{ title: 'Topic prevalence per time period' }, { title: 'Topic time series', accent: 'amber' }],
    why: 'Aggregating to fixed periods (not per video) smooths sampling noise and gives sparse channels a usable curve.',
  },
  {
    title: 'Hierarchical Pooling',
    items: [{ title: 'Channel-level + portfolio-level information' }, { title: 'Stabilized estimates for sparse channels', accent: 'amber' }],
    why: 'A channel with few videos borrows strength from the portfolio, so its estimate is not dominated by one outlier video.',
  },
  {
    title: 'Dynamic Trend Estimation',
    items: [{ title: 'Estimate prevalence + temporal trajectory' }, { title: 'Expected trend', accent: 'amber' }],
    why: 'Establishes what "normal fluctuation" looks like for this topic, so a real deviation can be measured against it.',
  },
  {
    title: 'Changepoint Detection',
    items: [{ title: 'Bayesian Online Changepoint Detection' }, { title: 'Probability of structural change', accent: 'amber' }],
    why: 'Answers the actual research question — did the topic-generating process change? — as a probability, not a yes/no threshold.',
  },
  {
    title: 'Momentum Scoring',
    items: [{ title: 'Post-change trajectory + magnitude + persistence' }, { title: 'Momentum score', accent: 'amber' }],
    why: 'A changepoint alone does not say the topic is rising or that it lasted — momentum scoring adds direction and persistence.',
  },
  {
    title: 'Uncertainty / Confidence',
    items: [{ title: 'Evidence volume + changepoint probability + temporal stability' }, { title: 'Confidence level', accent: 'amber' }],
    why: 'A strong-looking signal on 6 videos is not the same as one on 600 — confidence makes the evidence base explicit.',
  },
  {
    title: 'Emerging Topic Ranking',
    items: [{ title: 'Momentum + confidence + evidence' }, { title: 'Ranked emerging topics', accent: 'amber' }],
    why: 'Blends signal strength, trustworthiness and evidence into one shortlist so the earliest well-supported trends surface first.',
  },
]

export const CORE_PIPELINE = [
  'Historical YouTube content',
  'Topic modelling',
  'Topic prevalence over time',
  'Channel + portfolio information',
  'Hierarchical pooling',
  'Temporal trend estimation',
  'Bayesian changepoint detection',
  'Momentum scoring',
  'Uncertainty / confidence',
  'Ranked emerging topics',
]

export const RECENT_CHANGEPOINT_CUTOFF_IDX = 12 // signals with a changepoint at/after this period count as "recent"

export const KPI_SUMMARY = {
  channelsAnalysed: CHANNELS.length,
  videosAnalysed: TOTAL_VIDEOS_ANALYSED,
  topicsTracked: TOPIC_SIGNALS.length,
  topicsTrackedNote: 'Channel–topic time series (across 10 topic clusters)',
  emergingTopics: TOPIC_SIGNALS.filter((s) => s.status === STATUS.EMERGING).length,
  recentChangepoints: TOPIC_SIGNALS.filter((s) => s.cpIdx != null && s.cpIdx >= RECENT_CHANGEPOINT_CUTOFF_IDX).length,
  dataConfidence: 'Medium',
  dataConfidenceNote: 'Feasibility-scale sample — public data only, single media organization',
}

export const STATUS_TONE = {
  [STATUS.EMERGING]: 'amber',
  [STATUS.STABLE]: 'slate',
  [STATUS.DECLINING]: 'red',
  [STATUS.INSUFFICIENT]: 'slate',
}
