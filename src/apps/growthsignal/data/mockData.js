// ============================================================================
// GrowthSignal AI — Mock Research Data (Component 1)
// ----------------------------------------------------------------------------
// Channel-Relative Growth Opportunity Prediction.
//
// Single source of truth for this component's mock dataset. A future backend
// (BigQuery feature store + trained Logistic Regression / Random Forest /
// XGBoost models + SHAP service) can replace this file field-for-field
// without touching any page component.
//
// IMPORTANT: every number here is illustrative mock data for a prototype
// demonstration. Nothing in this file is a real experimental result.
// ============================================================================

// ----------------------------------------------------------------------------
// Deterministic pseudo-random generator so the generated dataset is stable
// across renders / reloads (no Math.random, no Date).
// ----------------------------------------------------------------------------
function rng(seed) {
  let s = seed % 2147483647
  if (s <= 0) s += 2147483646
  return () => (s = (s * 16807) % 2147483647) / 2147483647
}
const round1 = (n) => Math.round(n * 10) / 10
const round2 = (n) => Math.round(n * 100) / 100
const clamp = (n, lo, hi) => Math.max(lo, Math.min(hi, n))

// ----------------------------------------------------------------------------
// 18 channels inside a single owned multi-channel media organization.
// The system is aimed at the smaller / underperforming channels — raw views
// are NOT comparable across this list (50,000 vs 2,400), which is exactly why
// the modelling is channel-relative.
// ----------------------------------------------------------------------------
export const CHANNELS = [
  { id: 'tv-derana',        name: 'TV Derana',       category: 'Flagship Broadcast',    color: '#5ad4ff', subscribers: 1_240_000, subscribersLabel: '1.24M', videosAnalysed: 1420, baseline: 50_000, recentPerf: 1.02, tier: 'Stable' },
  { id: 'ada-derana',       name: 'Ada Derana',      category: 'News',                  color: '#3feee0', subscribers: 2_090_000, subscribersLabel: '2.09M', videosAnalysed: 1360, baseline: 46_000, recentPerf: 0.98, tier: 'Stable' },
  { id: 'derana-english',   name: 'Derana English',  category: 'News',                  color: '#a78bfa', subscribers: 218_000,   subscribersLabel: '218K',  videosAnalysed: 720,  baseline: 6_400,  recentPerf: 0.88, tier: 'Underperforming' },
  { id: 'ada-derana-biz',   name: 'Ada Derana Biz',  category: 'Business News',         color: '#7df9e6', subscribers: 121_000,   subscribersLabel: '121K',  videosAnalysed: 540,  baseline: 4_100,  recentPerf: 0.91, tier: 'Underperforming' },
  { id: 'etunes',           name: 'eTunes',          category: 'Music',                 color: '#ffcc66', subscribers: 892_000,   subscribersLabel: '892K',  videosAnalysed: 1180, baseline: 21_500, recentPerf: 1.04, tier: 'Stable' },
  { id: 'etunes-live',      name: 'eTunes Live',     category: 'Music · Live',          color: '#ff8fd8', subscribers: 241_000,   subscribersLabel: '241K',  videosAnalysed: 610,  baseline: 9_100,  recentPerf: 0.85, tier: 'Underperforming' },
  { id: 'etunes-classics',  name: 'eTunes Classics', category: 'Music',                 color: '#22c3ff', subscribers: 74_000,    subscribersLabel: '74K',   videosAnalysed: 430,  baseline: 2_800,  recentPerf: 0.94, tier: 'Underperforming' },
  { id: 'dream-star',       name: 'Dream Star',      category: 'Talent / Entertainment',color: '#14d6c8', subscribers: 640_000,   subscribersLabel: '640K',  videosAnalysed: 980,  baseline: 15_400, recentPerf: 1.11, tier: 'Growing' },
  { id: 'dream-star-jr',    name: 'Dream Star Juniors', category: 'Entertainment',      color: '#8b5cf6', subscribers: 182_000,   subscribersLabel: '182K',  videosAnalysed: 470,  baseline: 5_000,  recentPerf: 1.06, tier: 'Growing' },
  { id: 'fm-derana',        name: 'FM Derana',       category: 'Music · Radio',         color: '#5ad4ff', subscribers: 410_000,   subscribersLabel: '410K',  videosAnalysed: 860,  baseline: 11_800, recentPerf: 1.00, tier: 'Stable' },
  { id: 'fm-derana-live',   name: 'FM Derana Live',  category: 'Live',                  color: '#3feee0', subscribers: 149_000,   subscribersLabel: '149K',  videosAnalysed: 390,  baseline: 4_300,  recentPerf: 0.82, tier: 'Underperforming' },
  { id: 'aruna-lk',         name: 'Aruna.lk',        category: 'Entertainment & Lifestyle', color: '#a78bfa', subscribers: 164_000, subscribersLabel: '164K', videosAnalysed: 560, baseline: 8_200, recentPerf: 1.14, tier: 'Growing' },
  { id: 'aruna-music',      name: 'Aruna Music',     category: 'Music',                 color: '#7df9e6', subscribers: 95_000,    subscribersLabel: '95K',   videosAnalysed: 400,  baseline: 3_600,  recentPerf: 0.90, tier: 'Underperforming' },
  { id: 'aruna-vlogs',      name: 'Aruna Vlogs',     category: 'Lifestyle',             color: '#ffcc66', subscribers: 61_000,    subscribersLabel: '61K',   videosAnalysed: 320,  baseline: 2_400,  recentPerf: 1.03, tier: 'Growing' },
  { id: 'derana-sports',    name: 'Derana Sports',   category: 'Sports',                color: '#ff8fd8', subscribers: 312_000,   subscribersLabel: '312K',  videosAnalysed: 690,  baseline: 7_700,  recentPerf: 0.87, tier: 'Underperforming' },
  { id: 'derana-drama',     name: 'Derana Drama',    category: 'Drama',                 color: '#22c3ff', subscribers: 543_000,   subscribersLabel: '543K',  videosAnalysed: 900,  baseline: 18_900, recentPerf: 1.01, tier: 'Stable' },
  { id: 'derana-macro',     name: 'Derana Macro',    category: 'Talk Show',             color: '#14d6c8', subscribers: 128_000,   subscribersLabel: '128K',  videosAnalysed: 360,  baseline: 4_900,  recentPerf: 0.93, tier: 'Underperforming' },
  { id: 'derana-digital',   name: 'Derana Digital',  category: 'Entertainment',         color: '#8b5cf6', subscribers: 88_000,    subscribersLabel: '88K',   videosAnalysed: 300,  baseline: 3_100,  recentPerf: 1.08, tier: 'Growing' },
]

export const channelById = Object.fromEntries(CHANNELS.map((c) => [c.id, c]))
export const TOTAL_VIDEOS_ANALYSED = CHANNELS.reduce((s, c) => s + c.videosAnalysed, 0)

// ----------------------------------------------------------------------------
// Feature vocabulary — the observable, public, video-level features the model
// is built on. `key` links a feature to its global importance and to SHAP
// contribution rows.
// ----------------------------------------------------------------------------
export const FEATURES = [
  { key: 'momentum',   name: 'Recent channel momentum',   importance: 18.4 },
  { key: 'engagement', name: 'Historical engagement rate', importance: 14.1 },
  { key: 'topic',      name: 'Topic',                      importance: 12.7 },
  { key: 'format',     name: 'Format',                     importance: 11.3 },
  { key: 'ltv',        name: 'Like-to-view ratio',         importance: 10.2 },
  { key: 'interval',   name: 'Publishing interval',        importance: 8.8 },
  { key: 'frequency',  name: 'Upload frequency',           importance: 7.9 },
  { key: 'duration',   name: 'Video duration',             importance: 6.6 },
  { key: 'title',      name: 'Title characteristics',      importance: 5.4 },
  { key: 'comments',   name: 'Comment activity',           importance: 4.6 },
]
export const GLOBAL_FEATURE_IMPORTANCE = [...FEATURES].sort((a, b) => b.importance - a.importance)

// Human-readable label for a feature when it pushes the prediction DOWN.
const NEGATIVE_LABEL = {
  momentum: 'Slowing channel momentum',
  engagement: 'Below-average engagement rate',
  topic: 'Weak topic fit for this channel',
  format: 'Low format similarity to past wins',
  ltv: 'Soft like-to-view ratio',
  interval: 'Irregular publishing interval',
  frequency: 'Low recent upload frequency',
  duration: 'Sub-optimal video duration',
  title: 'Low-signal title characteristics',
  comments: 'Low recent comment activity',
}

export const TOPICS = [
  'Lifestyle', 'Behind the Scenes', 'News', 'Music', 'Drama',
  'Entertainment', 'Sports', 'Talk Show', 'Interviews', 'Comedy',
]
export const FORMATS = ['Short-form', 'Long-form', 'Live', 'News', 'Entertainment']
export const UPLOAD_PATTERNS = [
  'Weekday evening', 'Weekend morning', 'Consistent weekly',
  '2×/week cadence', 'Burst (3 in 5 days)', 'Daily',
]

// ----------------------------------------------------------------------------
// SHAP-style contribution builder for a generated opportunity row.
// Positive values increase the predicted probability of ABOVE-BASELINE
// performance; negative values decrease it. Contributions are illustrative.
// ----------------------------------------------------------------------------
function buildContributions(r, relativeScore) {
  const pool = [...FEATURES]
  // deterministic shuffle
  for (let i = pool.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1))
    ;[pool[i], pool[j]] = [pool[j], pool[i]]
  }
  const picks = pool.slice(0, 6)
  const aboveBaseline = relativeScore >= 1
  // if the row is an opportunity, 4 positive / 2 negative; if not, flip.
  const positiveCount = aboveBaseline ? 4 : 2
  const strength = 0.5 + Math.abs(relativeScore - 1)

  return picks
    .map((f, i) => {
      const positive = i < positiveCount
      const mag = round2((0.03 + r() * 0.15) * strength)
      const value = positive ? mag : -mag
      return {
        key: f.key,
        feature: positive ? f.name : NEGATIVE_LABEL[f.key],
        value: clamp(value, -0.22, 0.22),
      }
    })
    .sort((a, b) => b.value - a.value)
}

function classifyOpportunity(probability, relativeScore) {
  if (probability >= 0.7 && relativeScore >= 1.15) return 'High'
  if (probability >= 0.55 && relativeScore >= 1.03) return 'Medium'
  return 'Low'
}
function confidenceFromEvidence(n) {
  if (n >= 45) return 'High'
  if (n >= 20) return 'Medium'
  return 'Low'
}

// The canonical worked examples threaded verbatim through the research brief —
// pinned to their exact published figures rather than the generic formula.
const PINNED = {
  'aruna-lk': {
    topic: 'Lifestyle', format: 'Short-form', uploadPattern: 'Weekend morning',
    baseline: 8_200, predicted: 12_400, relativeScore: 1.51, probability: 0.84,
    opportunity: 'High', confidence: 'High', evidence: 63,
    contributions: [
      { key: 'topic', feature: 'Topic relevance', value: 0.18 },
      { key: 'momentum', feature: 'Recent channel momentum', value: 0.13 },
      { key: 'format', feature: 'Format similarity', value: 0.11 },
      { key: 'interval', feature: 'Upload timing', value: 0.07 },
      { key: 'engagement', feature: 'Historical engagement rate', value: 0.06 },
      { key: 'comments', feature: 'Low recent comment activity', value: -0.04 },
    ],
  },
  'dream-star': {
    topic: 'Behind the Scenes', format: 'Entertainment', uploadPattern: 'Consistent weekly',
    baseline: 15_400, predicted: 21_252, relativeScore: 1.38, probability: 0.79,
    opportunity: 'High', confidence: 'High', evidence: 58,
    contributions: [
      { key: 'momentum', feature: 'Recent channel momentum', value: 0.16 },
      { key: 'topic', feature: 'Topic relevance', value: 0.12 },
      { key: 'format', feature: 'Format similarity', value: 0.10 },
      { key: 'ltv', feature: 'Like-to-view ratio', value: 0.07 },
      { key: 'engagement', feature: 'Historical engagement rate', value: 0.05 },
      { key: 'duration', feature: 'Sub-optimal video duration', value: -0.05 },
    ],
  },
  'tv-derana': {
    topic: 'Interviews', format: 'Long-form', uploadPattern: 'Weekday evening',
    baseline: 50_000, predicted: 70_000, relativeScore: 1.40, probability: 0.77,
    opportunity: 'High', confidence: 'High', evidence: 71,
    contributions: [
      { key: 'topic', feature: 'Topic relevance', value: 0.15 },
      { key: 'momentum', feature: 'Recent channel momentum', value: 0.11 },
      { key: 'engagement', feature: 'Historical engagement rate', value: 0.09 },
      { key: 'title', feature: 'Title characteristics', value: 0.06 },
      { key: 'format', feature: 'Format similarity', value: 0.05 },
      { key: 'comments', feature: 'Low recent comment activity', value: -0.06 },
    ],
  },
  'dream-star-jr': {
    topic: 'Comedy', format: 'Short-form', uploadPattern: 'Burst (3 in 5 days)',
    baseline: 5_000, predicted: 7_000, relativeScore: 1.40, probability: 0.72,
    opportunity: 'High', confidence: 'Medium', evidence: 24,
    contributions: [
      { key: 'topic', feature: 'Topic relevance', value: 0.14 },
      { key: 'format', feature: 'Format similarity', value: 0.12 },
      { key: 'momentum', feature: 'Recent channel momentum', value: 0.08 },
      { key: 'frequency', feature: 'Upload frequency', value: 0.06 },
      { key: 'ltv', feature: 'Like-to-view ratio', value: 0.04 },
      { key: 'engagement', feature: 'Below-average engagement rate', value: -0.05 },
    ],
  },
}

function buildOpportunities() {
  const rows = []
  CHANNELS.forEach((ch, ci) => {
    const r = rng(ci * 97 + 13)
    for (let k = 0; k < 3; k++) {
      // slot 0 uses the pinned canonical row where one exists
      if (k === 0 && PINNED[ch.id]) {
        const p = PINNED[ch.id]
        rows.push({
          id: `${ch.id}-0`,
          channelId: ch.id,
          relativeUplift: round1((p.relativeScore - 1) * 100),
          ...p,
        })
        continue
      }
      const topic = TOPICS[(ci + k * 3) % TOPICS.length]
      const format = FORMATS[(ci + k) % FORMATS.length]
      const uploadPattern = UPLOAD_PATTERNS[Math.floor(r() * UPLOAD_PATTERNS.length)]
      const relativeScore = round2(clamp(0.82 + r() * 0.9, 0.7, 1.72))
      const predicted = Math.round(ch.baseline * relativeScore)
      const probability = round2(
        clamp(0.5 + (relativeScore - 1) * 0.62 + (r() - 0.5) * 0.08, 0.12, 0.95),
      )
      const evidence = Math.round(ch.videosAnalysed * (0.02 + r() * 0.055))
      rows.push({
        id: `${ch.id}-${k}`,
        channelId: ch.id,
        topic,
        format,
        uploadPattern,
        baseline: ch.baseline,
        predicted,
        relativeScore,
        relativeUplift: round1((relativeScore - 1) * 100),
        probability,
        opportunity: classifyOpportunity(probability, relativeScore),
        confidence: confidenceFromEvidence(evidence),
        evidence,
        contributions: buildContributions(r, relativeScore),
      })
    }
  })
  return rows
}

// Every scored (channel, topic, format) growth-opportunity candidate in the
// study. Every page filters / sorts / ranks this same list.
export const OPPORTUNITIES = buildOpportunities()

export const opportunityById = Object.fromEntries(OPPORTUNITIES.map((o) => [o.id, o]))

export function opportunitiesForChannel(channelId) {
  return OPPORTUNITIES.filter((o) => o.channelId === channelId)
}

// Blended rank score: probability of above-baseline weighted by the size of
// the predicted relative uplift (a big uplift the model is unsure about is
// ranked below a solid, well-evidenced one).
export function rankScore(o) {
  return o.probability * (0.5 + (o.relativeScore - 1))
}
export const RANKED_OPPORTUNITIES = [...OPPORTUNITIES].sort((a, b) => rankScore(b) - rankScore(a))

// ----------------------------------------------------------------------------
// Per-channel "outlook" — each channel's single strongest opportunity, used
// by the Overview channel-relative performance comparison.
// ----------------------------------------------------------------------------
export const CHANNEL_OUTLOOK = CHANNELS.map((ch) => {
  const lead = opportunitiesForChannel(ch.id).sort((a, b) => rankScore(b) - rankScore(a))[0]
  return {
    channelId: ch.id,
    name: ch.name,
    color: ch.color,
    tier: ch.tier,
    baseline: ch.baseline,
    predicted: lead.predicted,
    relativeScore: lead.relativeScore,
    relativeUplift: lead.relativeUplift,
    probability: lead.probability,
    opportunity: lead.opportunity,
    leadTopic: lead.topic,
    leadFormat: lead.format,
  }
}).sort((a, b) => b.relativeUplift - a.relativeUplift)

// ----------------------------------------------------------------------------
// Per-channel historical relative-performance series (last 12 months), where
// 1.00 == the channel's own rolling baseline. The final 3 points are a
// forward "predicted opportunity" band rather than observed history.
// ----------------------------------------------------------------------------
export const MONTHS = ['Aug', 'Sep', 'Oct', 'Nov', 'Dec', 'Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul']

export function historyForChannel(channelId) {
  const ch = channelById[channelId]
  const r = rng(channelId.length * 31 + ch.baseline)
  const trend = ch.tier === 'Growing' ? 0.012 : ch.tier === 'Underperforming' ? -0.009 : 0.001
  const out = []
  let level = ch.tier === 'Underperforming' ? 0.9 : ch.tier === 'Growing' ? 0.97 : 1.0
  for (let i = 0; i < 12; i++) {
    level = level + trend + (r() - 0.5) * 0.06
    const isForecast = i >= 9
    const actual = isForecast ? null : round2(clamp(level, 0.7, 1.5))
    const predicted = isForecast ? round2(clamp(level + 0.05, 0.7, 1.6)) : null
    out.push({
      month: MONTHS[i],
      baseline: 1.0,
      actual,
      predicted,
      // keep a continuous predicted line joining the last actual point
      predictedLine: isForecast || i === 8 ? round2(clamp(level + (isForecast ? 0.05 : 0), 0.7, 1.6)) : null,
    })
  }
  return out
}

// ----------------------------------------------------------------------------
// Per-channel topic & format performance roll-ups (Channel Analysis page).
// ----------------------------------------------------------------------------
export function topicPerformanceForChannel(channelId) {
  const r = rng(channelId.length * 17 + 5)
  return TOPICS.slice(0, 6).map((topic) => {
    const videos = 6 + Math.floor(r() * 40)
    const avgRelative = round2(clamp(0.85 + r() * 0.55, 0.7, 1.6))
    const aboveRate = round2(clamp((avgRelative - 0.8) * 0.9 + r() * 0.1, 0.05, 0.92))
    return {
      topic,
      videos,
      avgRelative,
      aboveRate,
      opportunity: avgRelative >= 1.15 ? 'High' : avgRelative >= 1.03 ? 'Medium' : 'Low',
    }
  }).sort((a, b) => b.avgRelative - a.avgRelative)
}

export function formatPerformanceForChannel(channelId) {
  const r = rng(channelId.length * 23 + 9)
  return FORMATS.map((format) => {
    const videos = 8 + Math.floor(r() * 55)
    const avgRelative = round2(clamp(0.82 + r() * 0.6, 0.7, 1.6))
    const aboveRate = round2(clamp((avgRelative - 0.8) * 0.85 + r() * 0.12, 0.05, 0.9))
    return {
      format,
      videos,
      avgRelative,
      aboveRate,
      opportunity: avgRelative >= 1.15 ? 'High' : avgRelative >= 1.03 ? 'Medium' : 'Low',
    }
  }).sort((a, b) => b.avgRelative - a.avgRelative)
}

// ----------------------------------------------------------------------------
// Model comparison — time-based hold-out test set. Illustrative values only.
// ----------------------------------------------------------------------------
export const MODEL_COMPARISON = [
  { model: 'Logistic Regression', rocAuc: 0.74, f1: 0.68, precision: 0.66, recall: 0.70, brier: 0.191, calibration: 'Moderate' },
  { model: 'Random Forest',       rocAuc: 0.82, f1: 0.75, precision: 0.74, recall: 0.77, brier: 0.142, calibration: 'Good' },
  { model: 'XGBoost',             rocAuc: 0.86, f1: 0.79, precision: 0.78, recall: 0.81, brier: 0.112, calibration: 'Good (isotonic-calibrated)' },
]
export const SELECTED_MODEL = MODEL_COMPARISON[2]

// Reliability-curve points for the selected model (predicted prob vs observed
// above-baseline frequency). Illustrative.
export const CALIBRATION_CURVE = [
  { predicted: 0.05, observed: 0.07 },
  { predicted: 0.15, observed: 0.13 },
  { predicted: 0.25, observed: 0.28 },
  { predicted: 0.35, observed: 0.32 },
  { predicted: 0.45, observed: 0.47 },
  { predicted: 0.55, observed: 0.53 },
  { predicted: 0.65, observed: 0.67 },
  { predicted: 0.75, observed: 0.72 },
  { predicted: 0.85, observed: 0.86 },
  { predicted: 0.95, observed: 0.91 },
]

// ----------------------------------------------------------------------------
// Time-aware validation split.
// ----------------------------------------------------------------------------
export const TEMPORAL_SPLIT = [
  { phase: 'Training Period',   window: 'Jan 2023 – Jun 2024', share: '58%', note: 'Model learns channel baselines & feature relationships from the past only.' },
  { phase: 'Validation Period', window: 'Jul 2024 – Dec 2024', share: '21%', note: 'Hyper-parameters & probability calibration tuned on a later, unseen window.' },
  { phase: 'Test Period',       window: 'Jan 2025 – Jun 2025', share: '21%', note: 'Final reported metrics — the most recent window, never seen in training.' },
]

// ----------------------------------------------------------------------------
// A single individual prediction explained, feature-by-feature (Feature
// Intelligence page). Base value + contributions ≈ model output.
// ----------------------------------------------------------------------------
export const INDIVIDUAL_SHAP_EXAMPLE = {
  channelId: 'aruna-lk',
  topic: 'Lifestyle',
  format: 'Short-form',
  baseValue: 0.33,
  output: 0.84,
  rows: [
    { feature: 'Recent channel momentum',    value: 'High',    contribution: 0.18, direction: 'Positive' },
    { feature: 'Topic relevance',            value: 'High',    contribution: 0.13, direction: 'Positive' },
    { feature: 'Format similarity',          value: 'Medium',  contribution: 0.11, direction: 'Positive' },
    { feature: 'Upload timing',              value: 'Weekend', contribution: 0.07, direction: 'Positive' },
    { feature: 'Historical engagement rate', value: 'Medium',  contribution: 0.06, direction: 'Positive' },
    { feature: 'Low recent comment activity',value: 'Low',     contribution: -0.04, direction: 'Negative' },
  ],
}

// ----------------------------------------------------------------------------
// Dataset summary (Research Evidence page).
// ----------------------------------------------------------------------------
export const DATASET_SUMMARY = CHANNELS.map((c) => ({
  channelId: c.id,
  name: c.name,
  color: c.color,
  videosSampled: c.videosAnalysed,
  historicalPeriod: 'Jan 2023 – Jun 2025',
  features: FEATURES.length,
  baselineObservations: Math.round(c.videosAnalysed * 0.72),
}))

export const KPI_SUMMARY = {
  channelsAnalysed: CHANNELS.length,
  videosAnalysed: TOTAL_VIDEOS_ANALYSED,
  predictionsGenerated: 3_614,
  highOpportunityVideos: 247,
  modelRocAuc: SELECTED_MODEL.rocAuc,
  dataConfidence: 'Medium',
  dataConfidenceNote: 'Feasibility-scale sample — public data only, single media organization',
}

// ----------------------------------------------------------------------------
// Methodology pipeline (Methodology page). Each stage carries a short "Why?".
// ----------------------------------------------------------------------------
export const METHODOLOGY_STEPS = [
  {
    title: 'Data Collection',
    items: [{ title: 'YouTube Data API' }, { title: 'Channels + Videos + Engagement' }],
    why: 'Establishes a consistent, public, channel-scoped history — the only ground the model is allowed to learn from.',
  },
  {
    title: 'Feature Engineering',
    items: [{ title: 'Metadata + Engagement' }, { title: 'Topic + Format + Upload behaviour' }, { title: 'Model-ready features', accent: 'cyan' }],
    why: 'Raw counts are not comparable across channels — normalized, video-level features let one model reason about very different-sized channels.',
  },
  {
    title: 'Channel Baseline',
    items: [{ title: 'Historical channel performance' }, { title: 'Rolling channel-relative baseline', accent: 'cyan' }],
    why: 'Each channel is scored against its OWN typical performance, so a strong result for a small channel is not hidden by a large channel’s absolute numbers.',
  },
  {
    title: 'Target Construction',
    items: [{ title: 'Actual performance vs historical baseline' }, { title: 'Above-baseline / Below-baseline label', accent: 'cyan' }],
    why: 'Turns the question into a well-posed binary problem — “did this beat the channel’s baseline?” — rather than an unstable raw-view regression.',
  },
  {
    title: 'Time-Aware Validation',
    items: [{ title: 'Historical training window' }, { title: 'Later validation window' }, { title: 'Future test window' }],
    why: 'Splitting by time (not randomly) prevents the model from “learning” future information and gives an honest estimate of forward performance.',
  },
  {
    title: 'Model Training',
    items: [{ title: 'Logistic Regression' }, { title: 'Random Forest' }, { title: 'XGBoost' }, { title: 'Probability of above-baseline', accent: 'cyan' }],
    why: 'A linear baseline, a bagged tree ensemble and a boosted ensemble are compared so the reported result is not tied to one model family.',
  },
  {
    title: 'Model Evaluation',
    items: [{ title: 'ROC-AUC' }, { title: 'F1 · Precision · Recall' }, { title: 'Calibration' }],
    why: 'Ranking quality (ROC-AUC), decision quality (F1) and probability trustworthiness (calibration) are different things — all three are checked.',
  },
  {
    title: 'Explainability',
    items: [{ title: 'SHAP values' }, { title: 'Feature-level explanation', accent: 'cyan' }],
    why: 'A score with no reason is not research-actionable — SHAP attributes each prediction back to the observable features that drove it.',
  },
  {
    title: 'Growth Opportunity',
    items: [{ title: 'Prediction + Relative uplift + Confidence' }, { title: 'Ranked growth opportunities', accent: 'cyan' }],
    why: 'Blends the probability, the size of the expected channel-relative uplift and the evidence behind it into a single ranked shortlist.',
  },
]

// Short pipeline used on the Overview "core message" strip.
export const CORE_PIPELINE = [
  'Historical channel data',
  'Video + engagement features',
  'Channel-specific baseline',
  'Relative performance target',
  'Time-aware machine learning',
  'Above-baseline probability',
  'SHAP explanation',
  'Ranked growth opportunities',
]

export function opportunityTone(level) {
  return level === 'High' ? 'cyan' : level === 'Medium' ? 'amber' : 'slate'
}
